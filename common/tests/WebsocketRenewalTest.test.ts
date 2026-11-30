import http from 'http';
import type { AddressInfo, Socket } from 'net';
import { setTimeout as sleep } from 'timers/promises';
import WebSocketClient, { WebSocketServer } from 'ws';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { WebsocketConnection, WebsocketStreamsBase } from '../src';

const STREAM = 'btcusdt@trade';

async function waitUntil(condition: () => boolean, timeout = 2000): Promise<void> {
    const deadline = Date.now() + timeout;
    while (!condition() && Date.now() < deadline) await sleep(10);
    expect(condition()).toBe(true);
}

class RenewalClient extends WebsocketStreamsBase {
    readonly sockets: WebSocketClient[] = [];

    protected createWebSocket(url: string): WebSocketClient {
        const ws = super.createWebSocket(url);
        this.sockets.push(ws);
        return ws;
    }

    renew(queued = false): void {
        const connection = this.connectionPool[0];
        const url = this.getReconnectURL(this.configuration.wsURL!, connection);
        if (queued) this.enqueueReconnection(connection, url, true);
        else this.initConnect(url, true, connection);
    }

    stop(): void {
        this.connectionPool.forEach((connection) => (connection.closeInitiated = true));
        for (const ws of this.sockets) {
            this.clearTimers(ws);
            ws.on('error', () => {});
            ws.terminate();
        }
    }
}

class RenewalServer {
    readonly wss = new WebSocketServer({ noServer: true });
    readonly server = http.createServer();
    readonly urls: string[] = [];
    private readonly heldSockets = new Set<Socket>();
    private readonly heldUpgrades: Array<() => void> = [];
    next: 'accept' | 'reject' | 'hold' = 'accept';

    constructor() {
        this.server.on('upgrade', (request, socket: Socket, head) => {
            this.urls.push(request.url!);
            const next = this.next;
            this.next = 'accept';
            if (next === 'reject') {
                socket.end(
                    'HTTP/1.1 503 Unavailable\r\nConnection: close\r\nContent-Length: 0\r\n\r\n'
                );
                return;
            }
            const upgrade = () => {
                if (!socket.destroyed) this.wss.handleUpgrade(request, socket, head, () => {});
            };
            if (next === 'hold') {
                this.heldSockets.add(socket);
                this.heldUpgrades.push(upgrade);
                socket.resume();
                socket.on('end', () => socket.destroy());
            } else {
                upgrade();
            }
        });
    }

    async start(): Promise<string> {
        await new Promise<void>((resolve) => this.server.listen(0, '127.0.0.1', resolve));
        return `ws://127.0.0.1:${(this.server.address() as AddressInfo).port}`;
    }

    release(): void {
        this.heldUpgrades.splice(0).forEach((upgrade) => upgrade());
    }

    drop(): void {
        this.wss.clients.forEach((ws) => ws.terminate());
    }

    async stop(): Promise<void> {
        this.drop();
        this.heldSockets.forEach((socket) => socket.destroy());
        await new Promise<void>((resolve) => this.server.close(() => resolve()));
    }
}

describe('Websocket renewal recovery', () => {
    let server: RenewalServer;
    let client: RenewalClient;

    beforeEach(async () => {
        for (const method of ['info', 'warn', 'error'] as const) {
            jest.spyOn(console, method).mockImplementation(() => {});
        }
        server = new RenewalServer();
        client = new RenewalClient({ wsURL: await server.start(), reconnectDelay: 40 });
        await client.connect();
        client.subscribe(STREAM);
    });

    afterEach(async () => {
        client.stop();
        await server.stop();
        // A reconnect's queue can still be finishing its one-second throttle wait.
        await sleep(1100);
        jest.restoreAllMocks();
    });

    it('reconnects an active renewed socket with its streams', async () => {
        const initial = client.connectionPool[0].ws;
        const message = jest.fn();
        client.streamCallbackMap.set(STREAM, new Set([message]));
        client.renew();
        await waitUntil(() => client.connectionPool[0].ws !== initial);
        await waitUntil(() => server.wss.clients.size === 1);

        server.drop();
        await waitUntil(() => server.urls.length === 3 && server.wss.clients.size === 1);
        expect(server.urls[2]).toContain(`streams=${STREAM}`);
        server.wss.clients.forEach((ws) =>
            ws.send(JSON.stringify({ stream: STREAM, data: { p: '1' } }))
        );
        await waitUntil(() => message.mock.calls.length === 1);
        expect(client.isConnected()).toBe(true);
    });

    it('recovers the original connection after a failed renewal', async () => {
        const original = client.connectionPool[0].ws;
        server.next = 'reject';
        client.renew();
        const failed = client.sockets[1];
        await waitUntil(() => failed.readyState === WebSocketClient.CLOSED);

        expect(client.connectionPool[0].renewalPending).toBe(false);
        expect(client.connectionPool[0].ws).toBe(original);
        expect(client.isConnected()).toBe(true);

        server.drop();
        await waitUntil(() => server.urls.length === 3 && server.wss.clients.size === 1);
        await sleep(1200);
        expect(client.isConnected()).toBe(true);
        expect(server.wss.clients.size).toBe(1);
    });

    it('does not reconnect a retired socket or mark its replacement as reconnecting', async () => {
        const original = client.connectionPool[0].ws!;
        client.renew();
        await waitUntil(() => client.connectionPool[0].ws !== original);

        original.terminate();
        await sleep(150);

        expect(server.urls).toHaveLength(2);
        expect(client.isConnected()).toBe(true);
        expect(client.connectionPool[0].reconnectionPending).toBe(false);
    });

    it('cancels an opening renewal when reconnecting supersedes it', async () => {
        server.next = 'hold';
        client.renew();
        const superseded = client.sockets[1];
        await waitUntil(() => server.urls.length === 2);

        server.drop();
        await waitUntil(() => server.urls.length === 3 && server.wss.clients.size === 1);
        expect(superseded.readyState).toBe(WebSocketClient.CLOSED);
        const active = client.connectionPool[0].ws;

        server.release();
        await sleep(1200);
        expect(client.connectionPool[0].ws).toBe(active);
        expect(client.isConnected()).toBe(true);
        expect(server.wss.clients.size).toBe(1);
    });

    it('does not run an old reconnect timer when its pending renewal opens first', async () => {
        const close = jest.spyOn(
            client as unknown as {
                closeConnectionGracefully: (
                    ws: WebSocketClient,
                    connection: WebsocketConnection
                ) => Promise<void>;
            },
            'closeConnectionGracefully'
        );
        server.next = 'hold';
        client.renew();
        await waitUntil(() => server.urls.length === 2);
        const original = client.connectionPool[0].ws!;

        server.drop();
        await waitUntil(() => original.readyState === WebSocketClient.CLOSED);
        server.release();
        await waitUntil(() => client.connectionPool[0].ws !== original);
        await sleep(150);

        expect(server.urls).toHaveLength(2);
        expect(client.isConnected()).toBe(true);
        expect(client.connectionPool[0].reconnectionPending).toBe(false);
        let closed = false;
        (close.mock.results[0].value as Promise<void>).then(() => {
            closed = true;
        });
        await waitUntil(() => closed);
    });

    it('adopts a renewal after an old reconnect is already queued and recovers its later close', async () => {
        server.next = 'hold';
        client.renew(true);
        await waitUntil(() => server.urls.length === 2);
        const original = client.connectionPool[0].ws!;

        server.drop();
        await waitUntil(() => client.connectionPool[0].reconnectionPending);
        server.release();
        await waitUntil(() => client.connectionPool[0].ws !== original);
        expect(client.isConnected()).toBe(true);
        await sleep(1200);
        expect(client.isConnected()).toBe(true);
        expect(server.urls).toHaveLength(2);

        const renewed = client.connectionPool[0].ws;
        server.drop();
        await waitUntil(() => server.urls.length === 3 && client.isConnected());
        expect(client.connectionPool[0].ws).not.toBe(renewed);
        expect(server.urls[2]).toContain(`streams=${STREAM}`);
        expect(server.wss.clients.size).toBe(1);
    });
});
