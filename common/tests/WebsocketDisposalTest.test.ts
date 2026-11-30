import http from 'http';
import type { AddressInfo, Socket } from 'net';
import { setTimeout as realSleep } from 'timers/promises';
import WebSocket, { WebSocketServer } from 'ws';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { WebsocketAPIBase, WebsocketCommon, WebsocketStreamsBase } from '../src';

class Fixture {
    readonly websocket = new WebSocketServer({ noServer: true });
    readonly hanging = new Set<Socket>();
    private readonly upgrades: Array<() => void> = [];
    private server?: http.Server;
    port = 0;
    attempts = 0;
    rejectPath: string | undefined;
    hang = false;
    onMessage?: (socket: WebSocket, data: string) => void;

    async start(): Promise<void> {
        const server = (this.server = http.createServer());
        server.on('upgrade', (request, socket: Socket, head) => {
            this.attempts++;
            if (this.rejectPath != null && request.url!.startsWith(this.rejectPath)) {
                socket.end('HTTP/1.1 503 Unavailable\r\nConnection: close\r\n\r\n');
                return;
            }
            const upgrade = () => {
                if (!socket.destroyed) {
                    this.websocket.handleUpgrade(request, socket, head, (websocket) => {
                        websocket.on('message', (data) =>
                            this.onMessage?.(websocket, String(data))
                        );
                    });
                }
            };
            if (this.hang) {
                this.hanging.add(socket);
                socket.on('end', () => socket.destroy());
                socket.on('close', () => this.hanging.delete(socket));
                socket.resume();
                this.upgrades.push(upgrade);
            } else {
                upgrade();
            }
        });
        await new Promise<void>((resolve) => server.listen(this.port, '127.0.0.1', resolve));
        this.port = (server.address() as AddressInfo).port;
    }

    drop(): void {
        this.websocket.clients.forEach((socket) => socket.terminate());
    }

    async stopListening(): Promise<void> {
        const server = this.server;
        this.server = undefined;
        await new Promise<void>((resolve) => server?.close(() => resolve()));
    }

    resume(): void {
        this.hang = false;
        this.upgrades.splice(0).forEach((upgrade) => upgrade());
    }

    async stop(): Promise<void> {
        this.drop();
        this.hanging.forEach((socket) => socket.destroy());
        if (this.server) await this.stopListening();
    }
}

function timers(client: WebsocketCommon): Map<WebSocket, Set<{ timer?: NodeJS.Timeout }>> {
    return (client as unknown as { connectionTimers: ReturnType<typeof timers> }).connectionTimers;
}

async function advanceUntil(condition: () => boolean, limit = 15_000): Promise<void> {
    for (let elapsed = 0; !condition() && elapsed <= limit; elapsed += 50) {
        await jest.advanceTimersByTimeAsync(50);
        await realSleep(2);
    }
    expect(condition()).toBe(true);
}

async function advance(ms: number): Promise<void> {
    let done = false;
    setTimeout(() => (done = true), ms);
    await advanceUntil(() => done, ms + 50);
}

async function settled<T>(promise: Promise<T>): Promise<T> {
    let done = false;
    promise.then(
        () => (done = true),
        () => (done = true)
    );
    await advanceUntil(() => done);
    return promise;
}

describe('WebSocket connection disposal', () => {
    let fixture: Fixture;
    let clients: WebsocketCommon[];

    beforeEach(async () => {
        fixture = new Fixture();
        clients = [];
        await fixture.start();
        for (const method of ['info', 'warn', 'error'] as const) {
            jest.spyOn(console, method).mockImplementation(() => {});
        }
        jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
    });

    afterEach(async () => {
        // Clean up the unpatched implementation too, so failing probes leave no live sockets.
        for (const client of clients) {
            client.connectionPool.forEach((connection) => (connection.closeInitiated = true));
            for (const [socket, records] of timers(client)) {
                records.forEach(({ timer }) => clearTimeout(timer));
                socket.on('error', () => {});
                socket.terminate();
            }
            client.connectionPool.forEach((connection) => connection.ws?.terminate());
        }
        await fixture.stop();
        await realSleep(5);
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    function stream(paths: string[] = []): WebsocketStreamsBase {
        const client = new WebsocketStreamsBase(
            { wsURL: `ws://127.0.0.1:${fixture.port}`, reconnectDelay: 50 },
            [],
            paths
        );
        clients.push(client);
        return client;
    }

    function api(): WebsocketAPIBase {
        const client = new WebsocketAPIBase({
            wsURL: `ws://127.0.0.1:${fixture.port}`,
            apiKey: 'unused',
            apiSecret: 'unused',
            reconnectDelay: 50,
        });
        clients.push(client);
        return client;
    }

    it.each(['API', 'Streams'])('disposes an initial %s failure before rejecting', async (kind) => {
        const client = kind === 'Streams' ? stream() : api();
        fixture.rejectPath = '/';
        await expect(settled(client.connect())).rejects.toThrow('503');
        fixture.rejectPath = undefined;
        await advance(3000);
        expect(fixture.websocket.clients.size).toBe(0);
        expect(timers(client).size).toBe(0);
    });

    it('disposes all routes after a partially successful initial connection', async () => {
        const client = stream(['market', 'public', 'private']);
        fixture.rejectPath = '/public';
        await expect(settled(client.connect())).rejects.toThrow('503');
        await advance(3000);
        expect(fixture.websocket.clients.size).toBe(0);
        expect(timers(client).size).toBe(0);
    });

    it.each(['API', 'Streams'])('disposes an initial %s handshake that times out', async (kind) => {
        const client = kind === 'Streams' ? stream() : api();
        fixture.hang = true;
        await expect(settled(client.connect())).rejects.toThrow('Websocket connection timed out');
        fixture.resume();
        await advance(3000);
        expect(fixture.websocket.clients.size).toBe(0);
        expect(timers(client).size).toBe(0);
    });

    it('cancels offline retries, including reconnects already waiting in the queue', async () => {
        const client = stream(['market', 'public', 'private']);
        await settled(client.connect());
        fixture.drop();
        await fixture.stopListening();
        await advance(200);
        await settled(client.disconnect());
        const attempts = fixture.attempts;
        await fixture.start();
        await advance(4000);
        expect(fixture.websocket.clients.size).toBe(0);
        expect(fixture.attempts).toBe(attempts);
        expect(timers(client).size).toBe(0);
    });

    it('disposes a renewal socket that is still handshaking outside the pool', async () => {
        const client = stream();
        await settled(client.connect());
        fixture.hang = true;
        await jest.advanceTimersByTimeAsync(23 * 60 * 60 * 1000);
        await advanceUntil(() => fixture.hanging.size === 1);
        await settled(client.disconnect());
        await advanceUntil(() => fixture.hanging.size === 0, 2000);
        expect(timers(client).size).toBe(0);
        fixture.resume();
        await advance(3000);
        expect(fixture.websocket.clients.size).toBe(0);
    });

    it('continues recovery until the owner explicitly disconnects', async () => {
        const client = stream();
        await settled(client.connect());
        fixture.drop();
        await advanceUntil(() => fixture.websocket.clients.size === 0);
        await advanceUntil(() => fixture.websocket.clients.size === 1);
        await settled(client.disconnect());
        await advance(3000);
        expect(fixture.websocket.clients.size).toBe(0);
    });

    it('lets an active API request finish while repeated disconnects await cleanup', async () => {
        const client = api();
        await settled(client.connect());
        let reply: (() => void) | undefined;
        fixture.onMessage = (socket, data) => {
            const { id } = JSON.parse(data) as { id: string };
            reply = () => socket.send(JSON.stringify({ id, result: { serverTime: 123 } }));
        };
        const response = client.sendMessage<{ serverTime: number }>('time');
        await advanceUntil(() => reply != null);
        let disconnected = false;
        const disconnect = client.disconnect().then(() => (disconnected = true));
        let disconnectedAgain = false;
        const repeated = client.disconnect().then(() => (disconnectedAgain = true));
        await advance(500);
        expect(disconnected).toBe(false);
        expect(disconnectedAgain).toBe(false);
        expect(fixture.websocket.clients.size).toBe(1);
        reply!();
        await expect(settled(response)).resolves.toEqual({ data: { serverTime: 123 } });
        await settled(disconnect);
        await repeated;
        await advanceUntil(() => fixture.websocket.clients.size === 0);
        expect(timers(client).size).toBe(0);
    });

    it('waits for base disposal before the streams disconnect promise resolves', async () => {
        let finish: (() => void) | undefined;
        jest.spyOn(WebsocketCommon.prototype, 'disconnect').mockImplementation(
            () => new Promise<void>((resolve) => (finish = resolve))
        );
        const client = stream();
        let disconnected = false;
        const disconnect = client.disconnect().then(() => (disconnected = true));
        await Promise.resolve();
        await Promise.resolve();
        expect(disconnected).toBe(false);
        finish!();
        await disconnect;
        expect(disconnected).toBe(true);
    });

    it('rejects an immediate API connect after disposing an opening handshake', async () => {
        const client = api();
        fixture.hang = true;
        const opening = client.connect().catch((error: Error) => error);
        await advanceUntil(() => fixture.hanging.size === 1);
        await client.disconnect();
        await expect(client.connect()).rejects.toThrow('Websocket connection is closed.');
        await expect(settled(opening)).resolves.toBeInstanceOf(Error);
        fixture.resume();
        await advance(3000);
        expect(fixture.websocket.clients.size).toBe(0);
    });

    it.each(['handshaking', 'closed'])(
        'finishes an original socket request while its replacement is %s',
        async (state) => {
            const client = api();
            await settled(client.connect());
            const original = Array.from(fixture.websocket.clients)[0];
            let reply: (() => void) | undefined;
            fixture.onMessage = (socket, data) => {
                const { id } = JSON.parse(data) as { id: string };
                reply = () => socket.send(JSON.stringify({ id, result: { serverTime: 123 } }));
            };
            const response = client.sendMessage<{ serverTime: number }>('time');
            response.catch(() => {});
            await advanceUntil(() => reply != null);
            fixture.hang = state === 'handshaking';
            original.send(JSON.stringify({ event: { e: 'serverShutdown' } }));
            if (state === 'handshaking') {
                await advanceUntil(() => fixture.hanging.size === 1);
            } else {
                await advanceUntil(() => fixture.websocket.clients.size === 2);
                const replacement = Array.from(fixture.websocket.clients).find(
                    (socket) => socket !== original
                )!;
                replacement.terminate();
                await advanceUntil(
                    () => client.connectionPool[0].ws?.readyState === WebSocket.CLOSED
                );
            }
            let disconnected = false;
            const disconnect = client.disconnect().then(() => (disconnected = true));
            await advance(250);
            expect(disconnected).toBe(false);
            reply!();
            await expect(settled(response)).resolves.toEqual({ data: { serverTime: 123 } });
            await settled(disconnect);
            await advanceUntil(() => fixture.websocket.clients.size === 0);
            expect(timers(client).size).toBe(0);
        }
    );
});
