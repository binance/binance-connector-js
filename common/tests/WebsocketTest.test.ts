import WebSocketClient from 'ws';
import crypto from 'crypto';
import { JSONParse } from 'json-with-bigint';
import { expect, beforeEach, afterEach, describe, it, jest } from '@jest/globals';
import { EventEmitter } from 'events';
import {
    WebsocketAPIBase,
    WebsocketStreamsBase,
    ConfigurationWebsocketAPI,
    ConfigurationWebsocketStreams,
    WebsocketCommon,
    WebsocketConnection,
    WebsocketApiResponse,
    Logger,
    delay,
    normalizeStreamId,
    clearSignerCache,
} from '../src';

jest.mock('ws');
jest.mock('../src/logger');

class TestWebsocketCommon extends WebsocketCommon {
    public testInitConnect(
        url: string,
        isRenewal: boolean = false,
        connection?: WebsocketConnection
    ): void {
        super.initConnect(url, isRenewal, connection);
    }

    public testGetAvailableConnections(
        allowNonEstablishedWebsockets: boolean = false,
        urlPath?: string
    ): WebsocketConnection[] {
        return super.getAvailableConnections(allowNonEstablishedWebsockets, urlPath);
    }

    public testGetConnection(
        allowNonEstablishedWebsockets: boolean = false,
        urlPath?: string
    ): WebsocketConnection {
        return super.getConnection(allowNonEstablishedWebsockets, urlPath);
    }

    public exposeScheduleTimer(
        connection: WebSocketClient,
        callback: () => void,
        delay: number,
        type: 'timeout' | 'interval' = 'timeout'
    ): NodeJS.Timeout {
        return super.scheduleTimer(connection, callback, delay, type);
    }

    public getTimers(connection: WebSocketClient) {
        return this.connectionTimers.get(connection) ?? new Set();
    }

    public clearTimers(connection: WebSocketClient): void {
        super.clearTimers(connection);
    }

    public async testConnectPool(url: string, connections?: WebsocketConnection[]): Promise<void> {
        return await super.connectPool(url, connections);
    }

    public testSend<T = unknown>(
        payload: string,
        id?: string,
        promiseBased: boolean = true,
        timeout: number = 5000,
        connection?: WebsocketConnection
    ): Promise<WebsocketApiResponse<T>> | void {
        return super.send(payload, id, promiseBased, timeout, connection);
    }
}

const createMockWebSocket = (state: number) =>
    Object.assign(new EventEmitter(), {
        close: jest.fn(),
        terminate: jest.fn(),
        ping: jest.fn(),
        pong: jest.fn(),
        send: jest.fn((data: string | Buffer, cb?: (err?: Error) => void) => {
            if (cb) cb();
        }),
        removeAllListeners: jest.fn(),
        readyState: state,
    }) as unknown as jest.Mocked<WebSocketClient> & EventEmitter;

describe('WebsocketCommon', () => {
    let wsCommon: TestWebsocketCommon;
    let mockWs: jest.Mocked<WebSocketClient> & EventEmitter;
    let mockLogger: jest.Mocked<Logger>;
    let configuration: {
        wsURL: string;
        mode: 'single' | 'pool';
        poolSize: number;
        reconnectDelay: number;
        compression: boolean;
        agent: boolean;
    };
    let connectionPool: WebsocketConnection[];

    beforeEach(() => {
        mockWs = createMockWebSocket(WebSocketClient.OPEN);

        jest.spyOn(mockWs, 'close');
        jest.spyOn(mockWs, 'removeAllListeners');

        mockLogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
            getInstance: jest.fn().mockReturnThis(),
        } as unknown as jest.Mocked<Logger>;

        (WebSocketClient as jest.MockedClass<typeof WebSocketClient>).mockImplementation(() =>
            createMockWebSocket(WebSocketClient.OPEN)
        );

        (Logger.getInstance as jest.MockedFunction<typeof Logger.getInstance>).mockReturnValue(
            mockLogger
        );

        connectionPool = [
            {
                id: 'test-id1',
                ws: createMockWebSocket(WebSocketClient.OPEN),
                closeInitiated: false,
                reconnectionPending: false,
                renewalPending: false,
                pendingRequests: new Map(),
            },
            {
                id: 'test-id2',
                ws: createMockWebSocket(WebSocketClient.OPEN),
                closeInitiated: false,
                reconnectionPending: false,
                renewalPending: false,
                pendingRequests: new Map(),
            },
            {
                id: 'test-id3',
                ws: createMockWebSocket(WebSocketClient.CLOSED),
                closeInitiated: false,
                reconnectionPending: false,
                renewalPending: false,
                pendingRequests: new Map(),
            },
        ];

        configuration = {
            wsURL: 'wss://test.com',
            mode: 'single',
            poolSize: 3,
            reconnectDelay: 1000,
            compression: false,
            agent: false,
        };
    });

    afterEach(() => {
        jest.clearAllMocks();
        jest.clearAllTimers();
    });

    describe('Initialization', () => {
        it('should initialize with a single connection in single mode', () => {
            const singleModeCommon = new TestWebsocketCommon({ wsURL: 'wss://test.com' });
            expect(singleModeCommon.connectionPool.length).toBe(1);
        });

        it('should initialize a connection pool in pool mode', () => {
            const poolModeCommon = new TestWebsocketCommon({
                wsURL: 'wss://test.com',
                mode: 'pool',
                poolSize: 3,
            });
            expect(poolModeCommon.connectionPool.length).toBe(3);
        });
    });

    describe('initConnect()', () => {
        const url = 'wss://test.com';

        beforeEach(() => {
            jest.useFakeTimers();
            wsCommon = new TestWebsocketCommon(configuration);
            wsCommon.testInitConnect(url, false);
        });

        it('should establish connection and set up event handlers', () => {
            expect(WebSocketClient).toHaveBeenCalledWith(url, {
                perMessageDeflate: false,
                agent: false,
            });
            expect(mockLogger.info).toHaveBeenCalledWith(
                `Establishing Websocket connection with id ${wsCommon.connectionPool[0].id} to: ${url}`
            );
        });

        it('should emit open event correctly', () => {
            const openListener = jest.fn();
            wsCommon.on('open', openListener);

            wsCommon.connectionPool[0].ws?.emit('open');
            expect(openListener).toHaveBeenCalledWith(wsCommon);
            expect(mockLogger.info).toHaveBeenCalledWith(
                `Connected to the Websocket Server with id ${wsCommon.connectionPool[0].id}: ${url}`
            );
        });

        it('should emit message event with connection data', () => {
            const messageListener = jest.fn();
            wsCommon.on('message', messageListener);

            const testMessage = Buffer.from('test message');
            wsCommon.connectionPool[0].ws?.emit('message', testMessage);
            expect(messageListener).toHaveBeenCalledWith(
                'test message',
                wsCommon.connectionPool[0]
            );
        });

        it('should emit ping and pong events correctly', () => {
            const pingListener = jest.fn();
            wsCommon.on('ping', pingListener);

            const data = Buffer.alloc(0);
            wsCommon.connectionPool[0].ws?.emit('ping', data);
            expect(pingListener).toHaveBeenCalledWith(data);
            expect(wsCommon.connectionPool[0].ws?.pong).toHaveBeenCalledWith(data);
        });

        it('should emit error event correctly', () => {
            const errorListener = jest.fn();
            wsCommon.on('error', errorListener);

            const testError = new Error('Test error');
            wsCommon.connectionPool[0].ws?.emit('error', testError);
            expect(errorListener).toHaveBeenCalledWith(testError);
        });

        it('should emit close event with correct arguments', () => {
            const closeListener = jest.fn();
            wsCommon.on('close', closeListener);

            const closeEventCode = 1000;
            const reason = 'Normal closure';
            wsCommon.connectionPool[0].ws?.emit('close', closeEventCode, reason);
            expect(closeListener).toHaveBeenCalledWith(closeEventCode, reason);
        });

        it('should handle automatic connection renewal after max connection duration', () => {
            jest.advanceTimersByTime(23 * 60 * 60 * 1000);
            expect(mockLogger.info).toHaveBeenCalledWith(
                `Renewing Websocket connection with id ${wsCommon.connectionPool[0].id}`
            );
            expect(WebSocketClient).toHaveBeenCalledTimes(2);
        });

        it('should clean up old connection and timers during connection renewal', async () => {
            const clearTimersSpy = jest.spyOn(wsCommon as never, 'clearTimers');

            const oldConnection = wsCommon.connectionPool[0].ws as WebSocketClient;

            const newConnection = createMockWebSocket(WebSocketClient.OPEN);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsCommon as any, 'createWebSocket').mockReturnValueOnce(newConnection);

            jest.advanceTimersByTime(23 * 60 * 60 * 1000);

            newConnection.emit('open');

            expect(wsCommon['connectionTimers'].size).toBe(2);

            jest.advanceTimersByTime(1000);

            jest.useRealTimers();
            await delay(2000);
            jest.useFakeTimers();

            expect(mockLogger.info).toHaveBeenCalledWith(
                `Renewing Websocket connection with id ${wsCommon.connectionPool[0].id}`
            );
            expect(oldConnection).not.toEqual(wsCommon.connectionPool[0].ws);
            expect(oldConnection.removeAllListeners).toHaveBeenCalled();
            expect(clearTimersSpy).toHaveBeenCalledWith(oldConnection);
            expect(wsCommon['connectionTimers'].size).toBe(1);
        });

        it('should not set closeInitiated during connection renewal', () => {
            wsCommon.testInitConnect(url, true);
            expect(wsCommon.connectionPool[0].closeInitiated).toBe(false);
        });

        it('should handle unexpected closure and schedule reconnection', () => {
            const reconnectDelay = configuration.reconnectDelay;
            Object.defineProperty(wsCommon.connectionPool[0].ws, 'readyState', {
                value: WebSocketClient.CLOSED,
                writable: true,
            });

            wsCommon.connectionPool[0].ws?.emit('close', 1006, 'Abnormal closure');
            jest.advanceTimersByTime(reconnectDelay);

            expect(mockLogger.info).toHaveBeenCalledWith(
                `Reconnecting conection with id ${wsCommon.connectionPool[0].id} to the server.`
            );
            expect(WebSocketClient).toHaveBeenCalledTimes(2);
        });
    });

    describe('closeConnectionGracefully()', () => {
        let connection: WebsocketConnection;

        beforeEach(() => {
            jest.useFakeTimers();
            wsCommon = new TestWebsocketCommon(configuration);
            connection = wsCommon.connectionPool[0];
        });

        it('should return early if no connection is provided', async () => {
            await wsCommon['closeConnectionGracefully'](null as never, null as never);

            expect(mockLogger.debug).not.toHaveBeenCalled();
            expect(mockWs.close).not.toHaveBeenCalled();
        });

        it('should wait for pending requests to complete before closing', async () => {
            connection.pendingRequests.set('test', { resolve: jest.fn(), reject: jest.fn() });

            const closePromise = wsCommon['closeConnectionGracefully'](mockWs, connection);

            jest.advanceTimersByTime(1000);
            expect(mockLogger.debug).toHaveBeenCalledWith(
                `Waiting for pending requests to complete before disconnecting websocket on connection ${connection.id}.`
            );

            connection.pendingRequests.clear();
            jest.advanceTimersByTime(1000);

            await closePromise;

            expect(mockWs.close).toHaveBeenCalled();
            expect(mockLogger.info).toHaveBeenCalledWith(
                `Closing Websocket connection on connection ${connection.id}.`
            );
        });

        it('should force-close the connection after timeout if pending requests are not completed', async () => {
            connection.pendingRequests.set('test', { resolve: jest.fn(), reject: jest.fn() });

            const closePromise = wsCommon['closeConnectionGracefully'](mockWs, connection);

            jest.advanceTimersByTime(30000);

            await closePromise;

            expect(mockLogger.warn).toHaveBeenCalledWith(
                `Force-closing websocket connection after 30 seconds on connection ${connection.id}.`
            );
            expect(mockWs.close).toHaveBeenCalled();
        });

        it('should clean up all timers after closing the connection', async () => {
            jest.spyOn(wsCommon as never, 'clearTimers');

            const closePromise = wsCommon['closeConnectionGracefully'](mockWs, connection);
            jest.advanceTimersByTime(1000);
            await closePromise;

            expect(wsCommon['clearTimers']).toHaveBeenCalledWith(mockWs);
            expect(wsCommon['connectionTimers'].get(mockWs)).toBeUndefined();
        });
    });

    describe('sessionReLogon()', () => {
        let connection: WebsocketConnection;
        let wsCommon: TestWebsocketCommon;
        let sendSpy: ReturnType<typeof jest.spyOn>;
        let debugSpy: ReturnType<typeof jest.spyOn>;
        let errorSpy: ReturnType<typeof jest.spyOn>;

        beforeEach(() => {
            wsCommon = new TestWebsocketCommon(configuration);
            connection = wsCommon.connectionPool[0];

            sendSpy = jest.spyOn(wsCommon as never, 'send');
            debugSpy = jest.spyOn(wsCommon.logger, 'debug').mockImplementation(() => {});
            errorSpy = jest.spyOn(wsCommon.logger, 'error').mockImplementation(() => {});
        });

        afterEach(() => {
            jest.restoreAllMocks();
        });

        it('should replay a saved sessionLogonReq and sets isSessionLoggedOn on success', async () => {
            connection.sessionLogonReq = {
                method: 'POST',
                payload: { foo: 'bar' },
                options: { isSessionLogon: true },
            };
            connection.isSessionLoggedOn = false;

            sendSpy.mockResolvedValue({ data: 'OK' });

            wsCommon['sessionReLogon'](connection);

            await Promise.resolve();

            expect(debugSpy).toHaveBeenCalledWith(
                `Session re-logon on connection ${connection.id}`,
                expect.objectContaining({ method: 'POST', params: { foo: 'bar' } })
            );

            await Promise.resolve();
            expect(connection.isSessionLoggedOn).toBe(true);
        });

        it('should log an error and leaves isSessionLoggedOn false on send failure', async () => {
            connection.sessionLogonReq = {
                method: 'POST',
                payload: {},
                options: { isSessionLogon: true },
            };
            connection.isSessionLoggedOn = false;

            sendSpy.mockRejectedValue(new Error('whoops'));

            wsCommon['sessionReLogon'](connection);
            await Promise.resolve();
            await Promise.resolve();

            expect(errorSpy).toHaveBeenCalledWith(
                `Session re-logon on connection ${connection.id} failed:`,
                expect.any(Error)
            );
            expect(connection.isSessionLoggedOn).toBe(false);
        });

        it('sould do nothing if already logged on', () => {
            connection.sessionLogonReq = { method: 'POST', payload: {}, options: {} };
            connection.isSessionLoggedOn = true;

            wsCommon['sessionReLogon'](connection);

            expect(sendSpy).not.toHaveBeenCalled();
            expect(debugSpy).not.toHaveBeenCalled();
            expect(errorSpy).not.toHaveBeenCalled();
        });

        it('sould do nothing if there is no sessionLogonReq', () => {
            connection.sessionLogonReq = undefined;
            connection.isSessionLoggedOn = false;

            wsCommon['sessionReLogon'](connection);

            expect(sendSpy).not.toHaveBeenCalled();
            expect(debugSpy).not.toHaveBeenCalled();
            expect(errorSpy).not.toHaveBeenCalled();
        });
    });

    describe('getAvailableConnections()', () => {
        beforeEach(() => {
            configuration.mode = 'pool';
            wsCommon = new TestWebsocketCommon(configuration, connectionPool);
        });

        it('should return first connection in single mode', () => {
            wsCommon = new TestWebsocketCommon({ wsURL: 'wss://x', mode: 'single' });
            const avail = wsCommon.testGetAvailableConnections();
            expect(avail).toEqual([wsCommon.connectionPool[0]]);
        });

        it('should filter only OPEN connections when allowNonEstablished=false in pool mode', () => {
            wsCommon = new TestWebsocketCommon(
                {
                    wsURL: 'wss://x',
                    mode: 'pool',
                    poolSize: 0,
                    reconnectDelay: 0,
                    compression: false,
                    agent: false,
                },
                connectionPool
            );
            const avail = wsCommon.testGetAvailableConnections(false);
            expect(avail.map((c: WebsocketConnection) => c.id)).toEqual(['test-id1', 'test-id2']);
        });

        it('should include CLOSED when allowNonEstablished=true in pool mode, ', () => {
            wsCommon = new TestWebsocketCommon(
                {
                    wsURL: 'wss://x',
                    mode: 'pool',
                    poolSize: 0,
                    reconnectDelay: 0,
                    compression: false,
                    agent: false,
                },
                connectionPool
            );
            const avail = wsCommon.testGetAvailableConnections(true);
            expect(avail.map((c: WebsocketConnection) => c.id)).toEqual([
                'test-id1',
                'test-id2',
                'test-id3',
            ]);
        });

        it('sould always excludes reconnectionPending or closeInitiated flags, even if allowNonEstablished=true', () => {
            connectionPool[0].reconnectionPending = true;
            connectionPool[2].closeInitiated = true;

            wsCommon = new TestWebsocketCommon(
                {
                    wsURL: 'wss://x',
                    mode: 'pool',
                    poolSize: 0,
                    reconnectDelay: 0,
                    compression: false,
                    agent: false,
                },
                connectionPool
            );
            const avail = wsCommon.testGetAvailableConnections(true);
            expect(avail.map((c: WebsocketConnection) => c.id)).toEqual(['test-id2']);
        });

        it('should not force first connection in single mode when urlPath is provided', () => {
            wsCommon = new TestWebsocketCommon(
                { wsURL: 'wss://x', mode: 'single' },
                connectionPool
            );

            const avail = wsCommon.testGetAvailableConnections(false, 'urlPath');
            expect(avail.map((c: WebsocketConnection) => c.id)).toEqual(['test-id1', 'test-id2']);
        });

        it('should not filter by urlPath in getAvailableConnections', () => {
            wsCommon = new TestWebsocketCommon({ wsURL: 'wss://x', mode: 'pool' }, connectionPool);

            connectionPool[0].urlPath = 'a';
            connectionPool[1].urlPath = 'b';
            connectionPool[2].urlPath = 'a';

            const avail = wsCommon.testGetAvailableConnections(false, 'a');
            expect(avail.map((c) => c.id)).toEqual(['test-id1', 'test-id2']);
        });
    });

    describe('getConnection()', () => {
        beforeEach(() => {
            configuration.mode = 'pool';
            wsCommon = new TestWebsocketCommon(configuration, connectionPool);
        });

        it('should return the first connection in single mode', () => {
            wsCommon = new TestWebsocketCommon(
                { wsURL: 'wss://test.com', mode: 'single' },
                connectionPool
            );

            const connection = wsCommon.testGetConnection();
            expect(connection).toBe(connectionPool[0]);
        });

        it('should cycle through available connections in pool mode (round-robin)', () => {
            const firstConnection = wsCommon.testGetConnection();
            const secondConnection = wsCommon.testGetConnection();
            const thirdConnection = wsCommon.testGetConnection();

            expect(firstConnection).toBe(connectionPool[0]);
            expect(secondConnection).toBe(connectionPool[1]);
            expect(thirdConnection).toBe(connectionPool[0]);
        });

        it('should skip connections that are not open or are flagged for closure/reconnection', () => {
            Object.defineProperty(connectionPool[0].ws!, 'readyState', {
                value: WebSocketClient.CLOSING,
            });
            Object.defineProperty(connectionPool[2].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            connectionPool[1].closeInitiated = true;

            const connection = wsCommon.testGetConnection();
            expect(connection).toBe(connectionPool[2]);
        });

        it('should return unopened connections when allowNonEstablishedWebsockets is true', () => {
            Object.defineProperty(connectionPool[0].ws!, 'readyState', {
                value: WebSocketClient.CLOSED,
            });
            Object.defineProperty(connectionPool[1].ws!, 'readyState', {
                value: WebSocketClient.CLOSED,
            });
            Object.defineProperty(connectionPool[2].ws!, 'readyState', {
                value: WebSocketClient.CLOSED,
            });

            const connection = wsCommon.testGetConnection(true);
            expect(connection).toBe(connectionPool[0]);
        });

        it('should throw an error if no connections are ready and allowNonEstablishedWebsockets is false', () => {
            connectionPool.forEach((connection) => {
                Object.defineProperty(connection.ws!, 'readyState', {
                    value: WebSocketClient.CLOSED,
                });
                connection.closeInitiated = true;
            });

            expect(() => wsCommon.testGetConnection()).toThrowError(
                'No available Websocket connections are ready.'
            );
        });

        it('should cycle through all connections even if some are unopened when allowNonEstablishedWebsockets is true', () => {
            Object.defineProperty(connectionPool[0].ws!, 'readyState', {
                value: WebSocketClient.CLOSED,
            });
            Object.defineProperty(connectionPool[1].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            Object.defineProperty(connectionPool[2].ws!, 'readyState', {
                value: WebSocketClient.CLOSED,
            });

            const firstConnection = wsCommon.testGetConnection(true);
            const secondConnection = wsCommon.testGetConnection(true);
            const thirdConnection = wsCommon.testGetConnection(true);

            expect(firstConnection).toBe(connectionPool[0]);
            expect(secondConnection).toBe(connectionPool[1]);
            expect(thirdConnection).toBe(connectionPool[2]);
        });

        it('should filter by urlPath when provided (pool mode)', () => {
            Object.defineProperty(connectionPool[0].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            Object.defineProperty(connectionPool[1].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            Object.defineProperty(connectionPool[2].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });

            connectionPool[0].closeInitiated = false;
            connectionPool[1].closeInitiated = false;
            connectionPool[2].closeInitiated = false;
            connectionPool[0].reconnectionPending = false;
            connectionPool[1].reconnectionPending = false;
            connectionPool[2].reconnectionPending = false;

            connectionPool[0].urlPath = 'a';
            connectionPool[1].urlPath = 'b';
            connectionPool[2].urlPath = 'a';

            const connection = wsCommon.testGetConnection(false, 'b');
            expect(connection).toBe(connectionPool[1]);
        });

        it('should round-robin only within the urlPath subset (pool mode)', () => {
            Object.defineProperty(connectionPool[0].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            Object.defineProperty(connectionPool[1].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            Object.defineProperty(connectionPool[2].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });

            connectionPool.forEach((c) => {
                c.closeInitiated = false;
                c.reconnectionPending = false;
            });

            connectionPool[0].urlPath = 'a';
            connectionPool[1].urlPath = 'b';
            connectionPool[2].urlPath = 'a';

            const first = wsCommon.testGetConnection(false, 'a');
            const second = wsCommon.testGetConnection(false, 'a');
            const third = wsCommon.testGetConnection(false, 'a');

            expect(first).toBe(connectionPool[0]);
            expect(second).toBe(connectionPool[2]);
            expect(third).toBe(connectionPool[0]);
        });

        it('should throw if no ready connections match urlPath (pool mode)', () => {
            Object.defineProperty(connectionPool[0].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            Object.defineProperty(connectionPool[1].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            Object.defineProperty(connectionPool[2].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });

            connectionPool.forEach((c) => {
                c.closeInitiated = false;
                c.reconnectionPending = false;
                c.urlPath = 'a';
            });

            expect(() => wsCommon.testGetConnection(false, 'b')).toThrowError(
                'No available Websocket connections are ready.'
            );
        });

        it('should NOT force the first connection in single mode when urlPath is provided', () => {
            wsCommon = new TestWebsocketCommon(
                { wsURL: 'wss://test.com', mode: 'single' },
                connectionPool
            );

            Object.defineProperty(connectionPool[0].ws!, 'readyState', {
                value: WebSocketClient.CLOSED,
            });
            Object.defineProperty(connectionPool[1].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            Object.defineProperty(connectionPool[2].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });

            connectionPool.forEach((c) => {
                c.closeInitiated = false;
                c.reconnectionPending = false;
            });

            connectionPool[0].urlPath = 'a';
            connectionPool[1].urlPath = 'b';
            connectionPool[2].urlPath = 'a';

            const connection = wsCommon.testGetConnection(false, 'a');
            expect(connection).toBe(connectionPool[2]);
        });

        it('should ignore urlPath filtering when urlPath is undefined (backwards compatible)', () => {
            Object.defineProperty(connectionPool[0].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            Object.defineProperty(connectionPool[1].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            Object.defineProperty(connectionPool[2].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });

            connectionPool.forEach((c) => {
                c.closeInitiated = false;
                c.reconnectionPending = false;
            });

            connectionPool[0].urlPath = 'a';
            connectionPool[1].urlPath = 'b';
            connectionPool[2].urlPath = 'c';

            const first = wsCommon.testGetConnection(false);
            const second = wsCommon.testGetConnection(false);
            const third = wsCommon.testGetConnection(false);

            expect(first).toBe(connectionPool[0]);
            expect(second).toBe(connectionPool[1]);
            expect(third).toBe(connectionPool[2]);
        });
    });

    describe('scheduleTimer()', () => {
        let wsCommon: TestWebsocketCommon;
        let dummyWs: WebSocketClient;

        beforeEach(() => {
            jest.useFakeTimers();
            const config = { mode: 'single' } as ConfigurationWebsocketAPI;
            wsCommon = new TestWebsocketCommon(config, []);
            dummyWs = {} as unknown as WebSocketClient;
        });

        afterEach(() => {
            jest.useRealTimers();
        });

        it('should add a timeout record to connectionTimers', () => {
            const cb = jest.fn();
            const timer = wsCommon.exposeScheduleTimer(dummyWs, cb, 500, 'timeout');

            const timers = wsCommon.getTimers(dummyWs);
            expect(timers.size).toBe(1);
            expect(timer).toBeDefined();
        });

        it('should invoke the callback after the delay and remove the record', () => {
            const cb = jest.fn();
            wsCommon.exposeScheduleTimer(dummyWs, cb, 1000, 'timeout');

            expect(cb).not.toHaveBeenCalled();
            expect(wsCommon.getTimers(dummyWs).size).toBe(1);

            jest.advanceTimersByTime(1000);

            expect(cb).toHaveBeenCalledTimes(1);
            expect(wsCommon.getTimers(dummyWs).size).toBe(0);
        });

        it('should add an interval record and not auto-remove after first tick', () => {
            const cb = jest.fn();
            wsCommon.exposeScheduleTimer(dummyWs, cb, 300, 'interval');

            jest.advanceTimersByTime(300);
            expect(cb).toHaveBeenCalledTimes(1);
            expect(wsCommon.getTimers(dummyWs).size).toBe(1);

            jest.advanceTimersByTime(300);
            expect(cb).toHaveBeenCalledTimes(2);
            expect(wsCommon.getTimers(dummyWs).size).toBe(1);
        });
    });

    describe('clearTimers()', () => {
        let wsCommon: TestWebsocketCommon;
        let dummyWs: WebSocketClient;

        beforeEach(() => {
            jest.useFakeTimers();
            const config = { mode: 'single' } as ConfigurationWebsocketAPI;
            wsCommon = new TestWebsocketCommon(config, []);
            dummyWs = {} as unknown as WebSocketClient;
        });

        afterEach(() => {
            jest.useRealTimers();
        });

        it('should remove all timers and clear underlying timeouts/intervals', () => {
            const cbTimeout = jest.fn();
            const cbInterval = jest.fn();

            wsCommon.exposeScheduleTimer(dummyWs, cbTimeout, 200, 'timeout');
            wsCommon.exposeScheduleTimer(dummyWs, cbInterval, 400, 'interval');

            expect(wsCommon.getTimers(dummyWs).size).toBe(2);

            wsCommon.clearTimers(dummyWs);

            expect(wsCommon.getTimers(dummyWs).size).toBe(0);

            jest.advanceTimersByTime(1000);
            expect(cbTimeout).not.toHaveBeenCalled();
            expect(cbInterval).not.toHaveBeenCalled();
        });
    });

    describe('connectPool()', () => {
        const url = 'wss://test.com';

        beforeEach(() => {
            jest.useFakeTimers();
            configuration.mode = 'pool';
            connectionPool.forEach((connection) => {
                if (connection.ws) {
                    Object.defineProperty(connection.ws, 'readyState', {
                        value: WebSocketClient.OPEN,
                        writable: true,
                    });
                }
            });
            wsCommon = new TestWebsocketCommon(configuration, connectionPool);
        });

        it('should connect all Websocket connections in the pool', async () => {
            const openPromises = connectionPool.map((connection) => {
                return new Promise<void>((resolve) => {
                    connection.ws?.on('open', () => resolve());
                });
            });

            const connectPromise = wsCommon.testConnectPool(url);
            connectionPool.forEach((connection) => connection.ws?.emit('open'));

            await connectPromise;
            await Promise.all(openPromises);

            expect(
                connectionPool.every((conn) => conn.ws?.readyState === WebSocketClient.OPEN)
            ).toBe(true);
        });

        it('should reject if any Websocket connection emits an error', async () => {
            const connectPromise = wsCommon.testConnectPool(url);

            const error = new Error('Test connection error');
            connectionPool[1].ws?.emit('error', error);

            await expect(connectPromise).rejects.toThrowError('Test connection error');
        });

        it('should reject if any Websocket connection is closed unexpectedly', async () => {
            const connectPromise = wsCommon.testConnectPool(url);

            connectionPool[2].ws?.emit('close');

            await expect(connectPromise).rejects.toThrowError('Connection closed unexpectedly.');
        });

        it('should resolve only when all connections are open', async () => {
            const connectPromise = wsCommon.testConnectPool(url);

            connectionPool[0].ws?.emit('open');
            connectionPool[2].ws?.emit('open');

            jest.useRealTimers();
            setTimeout(() => connectionPool[1].ws?.emit('open'), 1000);
            jest.useFakeTimers();

            jest.advanceTimersByTime(1000);
            await connectPromise;

            expect(
                connectionPool.every((conn) => conn.ws?.readyState === WebSocketClient.OPEN)
            ).toBe(true);
        });

        it('should call initConnect() for each connection', async () => {
            const initConnectSpy = jest.spyOn(wsCommon as never, 'initConnect');

            const connectPromise = wsCommon.testConnectPool(url);

            connectionPool.forEach((connection) => {
                connection.ws?.emit('open');
            });

            await connectPromise;

            expect(initConnectSpy).toHaveBeenCalledTimes(connectionPool.length);
            connectionPool.forEach((connection) => {
                expect(initConnectSpy).toHaveBeenCalledWith(url, false, connection);
            });
        });

        it('should connect only the provided subset (does not connect the full pool)', async () => {
            const initConnectSpy = jest.spyOn(wsCommon as never, 'initConnect');

            const subset = [connectionPool[0], connectionPool[2]];

            const connectPromise = wsCommon.testConnectPool(url, subset);

            subset.forEach((c) => c.ws?.emit('open'));

            await connectPromise;

            expect(initConnectSpy).toHaveBeenCalledTimes(subset.length);
            subset.forEach((c) => {
                expect(initConnectSpy).toHaveBeenCalledWith(url, false, c);
            });

            expect(initConnectSpy).not.toHaveBeenCalledWith(url, false, connectionPool[1]);
        });

        it('should not reject if a non-subset connection closes unexpectedly', async () => {
            const subset = [connectionPool[0], connectionPool[2]];

            const connectPromise = wsCommon.testConnectPool(url, subset);

            connectionPool[1].ws?.emit('close');

            subset.forEach((c) => c.ws?.emit('open'));

            await expect(connectPromise).resolves.toBeUndefined();
        });

        it('should reject if any subset connection emits an error (subset mode)', async () => {
            const subset = [connectionPool[0], connectionPool[2]];

            const connectPromise = wsCommon.testConnectPool(url, subset);

            const error = new Error('subset error');
            connectionPool[2].ws?.emit('error', error);

            await expect(connectPromise).rejects.toThrowError('subset error');
        });

        it('should reject if any subset connection closes unexpectedly (subset mode)', async () => {
            const subset = [connectionPool[0], connectionPool[2]];

            const connectPromise = wsCommon.testConnectPool(url, subset);

            connectionPool[0].ws?.emit('close');

            await expect(connectPromise).rejects.toThrowError('Connection closed unexpectedly.');
        });

        it('should use once() listeners: multiple open emits should not cause issues', async () => {
            const subset = [connectionPool[0], connectionPool[2]];

            const connectPromise = wsCommon.testConnectPool(url, subset);

            connectionPool[0].ws?.emit('open');
            connectionPool[0].ws?.emit('open');

            connectionPool[2].ws?.emit('open');

            await expect(connectPromise).resolves.toBeUndefined();
        });
    });

    describe('isConnected()', () => {
        beforeEach(() => {
            configuration.mode = 'pool';
            wsCommon = new TestWebsocketCommon(configuration, connectionPool);
        });

        it('should return true if at least one connection in the pool is open and not reconnecting', () => {
            const isConnected = wsCommon.isConnected();
            expect(isConnected).toBe(true);
        });

        it('should return true if the specified connection is open and not reconnecting', () => {
            const isConnected = wsCommon.isConnected(connectionPool[0]);
            expect(isConnected).toBe(true);
        });

        it('should return false if all connections in the pool are closed', () => {
            connectionPool.forEach((connection) => {
                if (connection.ws) {
                    Object.defineProperty(connection.ws, 'readyState', {
                        value: WebSocketClient.CLOSED,
                    });
                }
            });

            const isConnected = wsCommon.isConnected();
            expect(isConnected).toBe(false);
        });

        it('should return false if the specified connection is closed', () => {
            const isConnected = wsCommon.isConnected(connectionPool[2]);
            expect(isConnected).toBe(false);
        });

        it('should return false if all connections in the pool are reconnecting', () => {
            connectionPool.forEach((connection) => {
                connection.reconnectionPending = true;
            });

            const isConnected = wsCommon.isConnected();
            expect(isConnected).toBe(false);
        });

        it('should return false if the specified connection is reconnecting', () => {
            connectionPool[0].reconnectionPending = true;

            const isConnected = wsCommon.isConnected(connectionPool[0]);
            expect(isConnected).toBe(false);
        });

        it('should ignore connections marked as `closeInitiated` in the pool', () => {
            connectionPool[0].closeInitiated = true;

            const isConnected = wsCommon.isConnected();
            expect(isConnected).toBe(true);
        });

        it('should ignore a specific connection marked as `closeInitiated`', () => {
            connectionPool[0].closeInitiated = true;

            const isConnected = wsCommon.isConnected(connectionPool[0]);
            expect(isConnected).toBe(false);
        });

        it('should return false if no connections in the pool are open or valid', () => {
            connectionPool.forEach((connection) => {
                Object.defineProperty(connection.ws, 'readyState', {
                    value: WebSocketClient.CLOSING,
                });
            });

            const isConnected = wsCommon.isConnected();
            expect(isConnected).toBe(false);
        });

        it('should return false if the specified connection is not valid', () => {
            Object.defineProperty(connectionPool[0].ws, 'readyState', {
                value: WebSocketClient.CLOSING,
            });

            const isConnected = wsCommon.isConnected(connectionPool[0]);
            expect(isConnected).toBe(false);
        });
    });

    describe('disconnect()', () => {
        beforeEach(() => {
            jest.useFakeTimers();

            configuration.mode = 'pool';
            wsCommon = new TestWebsocketCommon(configuration, connectionPool);
        });

        it('should close all connections when connected', async () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);
            const closeConnectionGracefullySpy = jest.spyOn(
                wsCommon as never,
                'closeConnectionGracefully'
            );

            const disconnectPromise = wsCommon.disconnect();

            jest.advanceTimersByTime(3000);

            await disconnectPromise;

            connectionPool.forEach((connection) => {
                expect(connection.closeInitiated).toBe(true);
                expect(connection.isSessionLoggedOn).toBe(false);
                expect(connection.sessionLogonReq).toBeUndefined();
            });
            expect(closeConnectionGracefullySpy).toHaveBeenCalledTimes(connectionPool.length);
            connectionPool.forEach((connection) => {
                expect(closeConnectionGracefullySpy).toHaveBeenCalledWith(
                    connection.ws,
                    connection
                );
            });
            expect(mockLogger.info).toHaveBeenCalledWith(
                'Disconnected with Binance Websocket Server'
            );
        });

        it('should log a warning if no connections are open', async () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(false);

            const disconnectPromise = wsCommon.disconnect();

            jest.advanceTimersByTime(3000);

            await disconnectPromise;

            expect(mockLogger.warn).toHaveBeenCalledWith('No connection to close.');
        });

        it('should mark connections with closeInitiated before disconnecting', async () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);

            const disconnectPromise = wsCommon.disconnect();

            jest.advanceTimersByTime(3000);

            await disconnectPromise;

            connectionPool.forEach((connection) => {
                expect(connection.closeInitiated).toBe(true);
            });
        });

        it('should log a message when all connections are disconnected', async () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);

            const disconnectPromise = wsCommon.disconnect();

            jest.advanceTimersByTime(3000);

            await disconnectPromise;

            expect(mockLogger.info).toHaveBeenCalledWith(
                'Disconnected with Binance Websocket Server'
            );
        });

        it('should handle an empty connection pool gracefully', async () => {
            wsCommon = new TestWebsocketCommon({
                wsURL: 'wss://test.com',
                mode: 'pool',
                poolSize: 0,
            });

            await expect(wsCommon.disconnect()).resolves.toBeUndefined();
            expect(mockLogger.warn).toHaveBeenCalledWith('No connection to close.');
        });

        it('should not throw an error if a connection is missing its Websocket', async () => {
            connectionPool[0].ws = undefined;

            const disconnectPromise = wsCommon.disconnect();

            jest.advanceTimersByTime(3000);

            await disconnectPromise;

            expect(mockLogger.warn).not.toHaveBeenCalledWith(expect.stringContaining('Error'));
        });
    });

    describe('pingServer()', () => {
        beforeEach(() => {
            wsCommon = new TestWebsocketCommon(configuration, connectionPool);
        });

        it('should send ping to all ready connections', () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);

            wsCommon.pingServer();

            connectionPool.forEach((connection) => {
                if (connection.ws?.readyState === WebSocketClient.OPEN) {
                    expect(connection.ws.ping).toHaveBeenCalled();
                }
            });

            expect(mockLogger.debug).toHaveBeenCalledWith(
                'Sending PING to all connected Websocket servers.'
            );
        });

        it('should log a warning if no connections are ready', () => {
            connectionPool.forEach((connection) => {
                Object.defineProperty(connection.ws!, 'readyState', {
                    value: WebSocketClient.CLOSED,
                });
            });

            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(false);

            wsCommon.pingServer();

            expect(mockLogger.warn).toHaveBeenCalledWith(
                'Ping only can be sent when connection is ready.'
            );
            connectionPool.forEach((connection) => {
                expect(connection.ws?.ping).not.toHaveBeenCalled();
            });
        });

        it('should send ping to only ready connections when some are not ready', () => {
            const readyConnection = connectionPool[0];
            const notReadyConnection = connectionPool[1];
            Object.defineProperty(notReadyConnection.ws!, 'readyState', {
                value: WebSocketClient.CLOSING,
            });

            wsCommon.pingServer();

            expect(readyConnection.ws?.ping).toHaveBeenCalled();
            expect(notReadyConnection.ws?.ping).not.toHaveBeenCalled();

            expect(mockLogger.debug).toHaveBeenCalledWith(
                'Sending PING to all connected Websocket servers.'
            );
        });

        it('should not send ping if reconnection is pending for any connection', () => {
            connectionPool.forEach((connection) => {
                connection.reconnectionPending = true;
            });

            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(false);

            wsCommon.pingServer();

            expect(mockLogger.warn).toHaveBeenCalledWith(
                'Ping only can be sent when connection is ready.'
            );
            connectionPool.forEach((connection) => {
                expect(connection.ws?.ping).not.toHaveBeenCalled();
            });
        });
    });

    describe('send()', () => {
        const testPayload = 'test payload';
        const testId = 'test-id';

        beforeEach(() => {
            jest.useFakeTimers();

            configuration.mode = 'pool';
            wsCommon = new TestWebsocketCommon(configuration, connectionPool);
        });

        it('should send payload on a specific connection in sync mode', () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);
            const specificConnection = wsCommon.connectionPool[1];
            wsCommon.testSend(testPayload, testId, false, 5000, specificConnection);

            expect(specificConnection.ws?.send).toHaveBeenCalledWith(testPayload);
        });

        it('should throw an error if specific connection is not ready', () => {
            const specificConnection = wsCommon.connectionPool[1];
            Object.defineProperty(specificConnection.ws!, 'readyState', {
                value: WebSocketClient.CLOSING,
            });

            expect(() =>
                wsCommon.testSend(testPayload, testId, false, 5000, specificConnection)
            ).toThrowError('Unable to send message — connection is not available.');
        });

        it('should send payload when connected in sync mode without a specific connection', () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);
            wsCommon.testSend(testPayload, testId, false);

            expect(connectionPool[0].ws?.send).toHaveBeenCalledWith(testPayload);
        });

        it('should send payload on a specific connection in promise-based mode', async () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);
            const specificConnection = wsCommon.connectionPool[1];

            const sendPromise = wsCommon.testSend(
                testPayload,
                testId,
                true,
                5000,
                specificConnection
            );

            expect(specificConnection.ws?.send).toHaveBeenCalledWith(testPayload);

            const pendingRequest = specificConnection.pendingRequests.get(testId);
            pendingRequest?.resolve('test response');

            await expect(sendPromise).resolves.toEqual('test response');
        });

        it('should send payload in promise-based mode without a specific connection', async () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);

            const sendPromise = wsCommon.testSend(testPayload, testId, true);

            expect(connectionPool[0].ws?.send).toHaveBeenCalledWith(testPayload);

            const connection = wsCommon.connectionPool[0];
            const pendingRequest = connection.pendingRequests.get(testId);
            pendingRequest?.resolve('test response');

            await expect(sendPromise).resolves.toEqual('test response');
        });

        it('should reject with an error if not connected in promise-based mode', async () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(false);

            await expect(wsCommon.testSend(testPayload, testId, true, 5000)).rejects.toThrowError(
                'Unable to send message — connection is not available.'
            );
        });

        it('should reject with an error if id is not provided in promise-based mode', async () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);

            await expect(
                wsCommon.testSend(testPayload, undefined, true, 5000)
            ).rejects.toThrowError('id is required for promise-based sending.');

            expect(connectionPool[0].ws?.send).toHaveBeenCalledWith(testPayload);
        });

        it('should reject the promise after timeout if no response is received', async () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);

            const sendPromise = wsCommon.testSend(testPayload, testId, true, 1000);

            expect(connectionPool[0].ws?.send).toHaveBeenCalledWith(testPayload);

            jest.advanceTimersByTime(1000);

            await expect(sendPromise).rejects.toThrowError(`Request timeout for id: ${testId}`);

            const connection = wsCommon.connectionPool[0];
            expect(connection.pendingRequests.has(testId)).toBe(false);
        });

        it('should handle multiple connections and pending requests correctly with specific connections defined', async () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);

            const connection1 = wsCommon.connectionPool[0];
            const connection2 = wsCommon.connectionPool[1];

            const sendPromise1 = wsCommon.testSend(testPayload, 'id1', true, 5000);
            const sendPromise2 = wsCommon.testSend(testPayload, 'id2', true, 5000);

            expect(connection1.ws?.send).toHaveBeenCalledWith(testPayload);
            expect(connection2.ws?.send).toHaveBeenCalledWith(testPayload);

            connection1.pendingRequests.get('id1')?.resolve('response1');
            connection2.pendingRequests.get('id2')?.resolve('response2');

            await expect(sendPromise1).resolves.toEqual('response1');
            await expect(sendPromise2).resolves.toEqual('response2');
        });

        it('should handle multiple connections and pending requests correctly with specific connections defined', async () => {
            jest.spyOn(wsCommon, 'isConnected').mockReturnValue(true);

            const connection1 = wsCommon.connectionPool[0];
            const connection2 = wsCommon.connectionPool[1];

            const sendPromise1 = wsCommon.testSend(testPayload, 'id1', true, 5000, connection1);
            const sendPromise2 = wsCommon.testSend(testPayload, 'id2', true, 5000, connection2);

            expect(connection1.ws?.send).toHaveBeenCalledWith(testPayload);
            expect(connection2.ws?.send).toHaveBeenCalledWith(testPayload);

            connection1.pendingRequests.get('id1')?.resolve('response1');
            connection2.pendingRequests.get('id2')?.resolve('response2');

            await expect(sendPromise1).resolves.toEqual('response1');
            await expect(sendPromise2).resolves.toEqual('response2');
        });
    });

    describe('processQueue()', () => {
        const url = 'wss://test.com';
        const throttleRate = 1000;

        beforeEach(() => {
            jest.useRealTimers();
            wsCommon = new TestWebsocketCommon(configuration);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsCommon as any, 'initConnect').mockImplementation(async () =>
                Promise.resolve()
            );
        });

        it('should process all items in the queue sequentially', async () => {
            connectionPool.forEach((connection) =>
                wsCommon['connectionQueue'].push({ connection, url, isRenewal: false })
            );

            await wsCommon['processQueue'](throttleRate);

            connectionPool.forEach((connection) => {
                expect(wsCommon['initConnect']).toHaveBeenCalledWith(url, false, connection);
            });

            expect(wsCommon['connectionQueue'].length).toBe(0);
        });

        it('should throttle the queue processing based on the throttleRate', async () => {
            jest.spyOn(global, 'setTimeout');

            connectionPool.forEach((connection) =>
                wsCommon['connectionQueue'].push({ connection, url, isRenewal: false })
            );

            await wsCommon['processQueue'](throttleRate);

            expect(setTimeout).toHaveBeenCalledTimes(connectionPool.length);
            expect(setTimeout).toHaveBeenCalledWith(expect.any(Function), throttleRate);
        });

        it('should not start processing if queueProcessing is already true', async () => {
            wsCommon['queueProcessing'] = true;

            await wsCommon['processQueue'](throttleRate);

            expect(wsCommon['initConnect']).not.toHaveBeenCalled();
        });

        it('should reset queueProcessing to false after processing', async () => {
            connectionPool.forEach((connection) =>
                wsCommon['connectionQueue'].push({ connection, url, isRenewal: false })
            );

            await wsCommon['processQueue'](throttleRate);

            expect(wsCommon['queueProcessing']).toBe(false);
        });
    });

    describe('enqueueReconnection()', () => {
        const url = 'wss://test.com';
        const throttleRate = 1000;

        beforeEach(() => {
            jest.useRealTimers();
            wsCommon = new TestWebsocketCommon(configuration, connectionPool);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsCommon as any, 'initConnect').mockImplementation(async () =>
                Promise.resolve()
            );
        });

        it('should add reconnection to the queue and trigger processQueue', async () => {
            const processQueueSpy = jest
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                .spyOn(wsCommon as any, 'processQueue')
                .mockImplementation(async () => Promise.resolve());

            wsCommon['enqueueReconnection'](connectionPool[0], url, false);

            expect(wsCommon['connectionQueue']).toEqual([
                { connection: connectionPool[0], url, isRenewal: false },
            ]);

            expect(processQueueSpy).toHaveBeenCalled();
        });

        it('should handle multiple enqueued reconnections correctly', async () => {
            const processQueueSpy = jest
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                .spyOn(wsCommon as any, 'processQueue')
                .mockImplementation(async () => Promise.resolve());

            connectionPool.forEach((connection) => {
                wsCommon['enqueueReconnection'](connection, url, false);
            });

            expect(wsCommon['connectionQueue'].length).toBe(connectionPool.length);

            expect(processQueueSpy).toHaveBeenCalledTimes(3);
        });

        it('should handle renewals correctly', async () => {
            wsCommon['enqueueReconnection'](connectionPool[0], url, true);

            await wsCommon['processQueue'](throttleRate);

            expect(wsCommon['initConnect']).toHaveBeenCalledWith(url, true, connectionPool[0]);
        });
    });

    describe('Reconnection on single mode', () => {
        const url = 'wss://test.com';

        beforeEach(() => {
            jest.useFakeTimers();
            wsCommon = new TestWebsocketCommon(configuration);
            wsCommon.testInitConnect(url, false);
        });

        it('should reconnect every 23 hours', () => {
            jest.advanceTimersByTime(23 * 60 * 60 * 1000);

            expect(mockLogger.info).toHaveBeenCalledWith(
                `Renewing Websocket connection with id ${wsCommon.connectionPool[0].id}`
            );
            expect(WebSocketClient).toHaveBeenCalledWith(url, {
                perMessageDeflate: false,
                agent: false,
            });
        });

        it('should avoid downtime by maintaining old connection during reconnection', () => {
            jest.advanceTimersByTime(23 * 60 * 60 * 1000);

            const newConnection = wsCommon.connectionPool[0].ws;

            expect(newConnection).toBeDefined();
            expect(wsCommon.connectionPool[0].renewalPending).toBe(true);
        });

        it('should route new traffic to the new connection after it opens', () => {
            jest.advanceTimersByTime(23 * 60 * 60 * 1000);

            const oldConnection = wsCommon.connectionPool[0].ws;
            const newConnection = createMockWebSocket(WebSocketClient.OPEN);
            wsCommon.connectionPool[0].ws = newConnection;

            newConnection.emit('open');

            expect(wsCommon.connectionPool[0].ws).toBe(newConnection);
            expect(oldConnection).not.toEqual(newConnection);
        });

        it('should close the old connection only after all pending requests are completed', async () => {
            const clearTimersSpy = jest.spyOn(wsCommon as never, 'clearTimers');
            const oldConnection = wsCommon.connectionPool[0].ws as WebSocketClient;

            const newConnection = createMockWebSocket(WebSocketClient.OPEN);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsCommon as any, 'createWebSocket').mockReturnValueOnce(newConnection);

            wsCommon.connectionPool[0].pendingRequests.set('req1', {
                resolve: jest.fn(),
                reject: jest.fn(),
            });

            jest.advanceTimersByTime(23 * 60 * 60 * 1000);

            newConnection.emit('open');

            wsCommon.connectionPool[0].pendingRequests.clear();

            jest.advanceTimersByTime(1000);

            jest.useRealTimers();
            await delay(2000);
            jest.useFakeTimers();

            expect(oldConnection).not.toEqual(wsCommon.connectionPool[0].ws);
            expect(oldConnection.removeAllListeners).toHaveBeenCalled();
            expect(clearTimersSpy).toHaveBeenCalled();
        });

        it('should force close the old connection if pending requests do not complete within timeout', async () => {
            const clearTimersSpy = jest.spyOn(wsCommon as never, 'clearTimers');
            const oldConnection = wsCommon.connectionPool[0].ws as WebSocketClient;

            const newConnection = createMockWebSocket(WebSocketClient.OPEN);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsCommon as any, 'createWebSocket').mockReturnValueOnce(newConnection);

            wsCommon.connectionPool[0].pendingRequests.set('req1', {
                resolve: jest.fn(),
                reject: jest.fn(),
            });

            jest.advanceTimersByTime(23 * 60 * 60 * 1000);

            newConnection.emit('open');

            jest.advanceTimersByTime(31000);

            jest.useRealTimers();
            await delay(1000);
            jest.useFakeTimers();

            expect(oldConnection).not.toEqual(wsCommon.connectionPool[0].ws);
            expect(oldConnection.removeAllListeners).toHaveBeenCalled();
            expect(clearTimersSpy).toHaveBeenCalled();
            expect(mockLogger.warn).toHaveBeenCalledWith(
                `Force-closing websocket connection after 30 seconds on connection ${wsCommon.connectionPool[0].id}.`
            );
        });
    });

    describe('Reconnection on pool mode', () => {
        const url = 'wss://test.com';

        beforeEach(() => {
            jest.useFakeTimers();

            wsCommon = new TestWebsocketCommon(configuration, connectionPool);

            wsCommon.connectionPool.forEach((connection) => {
                delete connection.ws;
                wsCommon.testInitConnect(url, false, connection);
            });
        });

        it('should reconnect all connections every 23 hours', async () => {
            jest.advanceTimersByTime(23 * 60 * 60 * 1000);

            await jest.runAllTimersAsync();

            wsCommon.connectionPool.forEach((connection) => {
                expect(connection.ws).toBeDefined();
            });
        });

        it('should maintain old connections during reconnection', async () => {
            jest.advanceTimersByTime(23 * 60 * 60 * 1000);

            await jest.runAllTimersAsync();

            wsCommon.connectionPool.forEach((connection) => {
                expect(connection.renewalPending).toBe(true);
            });
        });

        it('should route new traffic to new connections after they open', async () => {
            jest.advanceTimersByTime(23 * 60 * 60 * 1000);

            await jest.runAllTimersAsync();

            wsCommon.connectionPool.forEach((connection, index) => {
                const oldConnection = connection.ws;
                const newConnection = createMockWebSocket(WebSocketClient.OPEN);

                connection.ws = newConnection;
                newConnection.emit('open');

                expect(wsCommon.connectionPool[index].ws).toBe(newConnection);
                expect(oldConnection).not.toEqual(newConnection);
            });
        });
    });

    describe('Reconnection on Close', () => {
        const url = 'wss://test.com';

        beforeEach(() => {
            jest.useFakeTimers();
            wsCommon = new TestWebsocketCommon(configuration);
            wsCommon.testInitConnect(url);
        });

        it('should reconnect automatically if the server closes the connection', async () => {
            wsCommon.connectionPool[0].ws?.emit('close', 1000, 'Normal closure');

            jest.advanceTimersByTime(configuration.reconnectDelay);

            jest.useRealTimers();
            await delay(1000);
            jest.useFakeTimers();

            expect(mockLogger.info).toHaveBeenCalledWith(
                `Reconnecting conection with id ${wsCommon.connectionPool[0].id} to the server.`
            );
            expect(WebSocketClient).toHaveBeenCalledWith(url, {
                perMessageDeflate: false,
                agent: false,
            });
        });

        it('should not reconnect if manually disconnected', async () => {
            jest.useRealTimers();
            await delay(1000);
            jest.useFakeTimers();

            wsCommon.disconnect();

            wsCommon.connectionPool[0].ws?.emit('close', 1000, 'Normal closure');

            jest.advanceTimersByTime(configuration.reconnectDelay);

            expect(mockLogger.info).not.toHaveBeenCalledWith(
                `Reconnecting conection with id ${wsCommon.connectionPool[0].id} to the server.`
            );
            expect(WebSocketClient).toHaveBeenCalledTimes(1);
        });

        it('should reset reconnectionPending flag after successful reconnection', () => {
            wsCommon.connectionPool[0].reconnectionPending = true;

            wsCommon.connectionPool[0].ws?.emit('open');

            expect(wsCommon.connectionPool[0].reconnectionPending).toBe(false);
        });

        it('should clean up closed WebSocket', () => {
            const clearTimersSpy = jest.spyOn(wsCommon as never, 'clearTimers');
            const oldConnection = wsCommon.connectionPool[0].ws as WebSocketClient;

            wsCommon.connectionPool[0].ws?.emit('close', 1006, 'Abnormal closure');

            expect(oldConnection.removeAllListeners).toHaveBeenCalled();
            expect(clearTimersSpy).toHaveBeenCalledWith(oldConnection);
        });
    });
});

describe('WebsocketAPIBase', () => {
    jest.mock('crypto');

    let wsAPI: WebsocketAPIBase;
    let connectionPool: WebsocketConnection[];
    let mockLogger: jest.Mocked<Logger>;
    let configuration: ConfigurationWebsocketAPI;

    beforeEach(() => {
        jest.useFakeTimers();

        mockLogger = {
            info: jest.fn(),
            warn: jest.fn(),
            error: jest.fn(),
            debug: jest.fn(),
            getInstance: jest.fn().mockReturnThis(),
        } as unknown as jest.Mocked<Logger>;
        (Logger.getInstance as jest.MockedFunction<typeof Logger.getInstance>).mockReturnValue(
            mockLogger
        );

        jest.spyOn(crypto, 'randomBytes').mockImplementation(() =>
            Buffer.from('mocked_random_bytes')
        );

        connectionPool = [
            {
                id: 'test-id1',
                ws: Object.assign(new EventEmitter(), {
                    close: jest.fn(),
                    terminate: jest.fn(),
                    ping: jest.fn(),
                    pong: jest.fn(),
                    send: jest.fn((data: string | Buffer, cb?: (err?: Error) => void) => {
                        if (cb) cb();
                    }),
                    removeAllListeners: jest.fn(),
                    readyState: WebSocketClient.OPEN,
                }) as unknown as jest.Mocked<WebSocketClient> & EventEmitter,
                closeInitiated: false,
                reconnectionPending: false,
                renewalPending: false,
                pendingRequests: new Map(),
            },
            {
                id: 'test-id2',
                ws: Object.assign(new EventEmitter(), {
                    close: jest.fn(),
                    terminate: jest.fn(),
                    ping: jest.fn(),
                    pong: jest.fn(),
                    send: jest.fn((data: string | Buffer, cb?: (err?: Error) => void) => {
                        if (cb) cb();
                    }),
                    removeAllListeners: jest.fn(),
                    readyState: WebSocketClient.OPEN,
                }) as unknown as jest.Mocked<WebSocketClient> & EventEmitter,
                closeInitiated: false,
                reconnectionPending: false,
                renewalPending: false,
                pendingRequests: new Map(),
            },
            {
                id: 'test-id3',
                ws: Object.assign(new EventEmitter(), {
                    close: jest.fn(),
                    terminate: jest.fn(),
                    ping: jest.fn(),
                    pong: jest.fn(),
                    send: jest.fn((data: string | Buffer, cb?: (err?: Error) => void) => {
                        if (cb) cb();
                    }),
                    removeAllListeners: jest.fn(),
                    readyState: WebSocketClient.OPEN,
                }) as unknown as jest.Mocked<WebSocketClient> & EventEmitter,
                closeInitiated: false,
                reconnectionPending: false,
                renewalPending: false,
                pendingRequests: new Map(),
            },
        ];

        configuration = {
            wsURL: 'wss://ws-api.binance.com:443/ws-api/v3',
            apiKey: 'test-api-key',
            apiSecret: 'test-api-secret',
            timeout: 10000,
        };

        wsAPI = new WebsocketAPIBase(configuration, connectionPool);
    });

    afterEach(() => {
        jest.clearAllMocks();
        jest.clearAllTimers();
    });

    describe('connect()', () => {
        it('should establish a WebSocket connection if not already connected', async () => {
            jest.spyOn(wsAPI, 'isConnected').mockReturnValue(false);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsAPI as any, 'connectPool').mockResolvedValue({});

            await wsAPI.connect();

            expect(mockLogger.info).not.toHaveBeenCalledWith(
                'WebSocket connection already established'
            );
        });

        it('should not establish a new connection if already connected', async () => {
            jest.spyOn(wsAPI, 'isConnected').mockReturnValue(true);

            await wsAPI.connect();

            expect(mockLogger.info).toHaveBeenCalledWith(
                'WebSocket connection already established'
            );
        });

        it('should reject with an error if connectPool is failing', async () => {
            jest.spyOn(wsAPI, 'isConnected').mockReturnValue(false);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsAPI as any, 'connectPool').mockRejectedValue(
                new Error('Connection failed')
            );

            await expect(wsAPI.connect()).rejects.toThrowError('Connection failed');
        });

        it('should handle connection timeout correctly', async () => {
            jest.spyOn(wsAPI, 'isConnected').mockReturnValue(false);

            const connectPromise = wsAPI.connect();

            jest.advanceTimersByTime(10000);

            await expect(connectPromise).rejects.toThrowError('Websocket connection timed out');
        });
    });

    describe('sendMessage()', () => {
        beforeEach(() => {
            jest.spyOn(wsAPI, 'isConnected').mockReturnValue(true);
            jest.spyOn(crypto, 'createHmac').mockReturnValue({
                update: jest.fn().mockReturnThis(),
                digest: jest.fn().mockReturnValue('mock-signature'),
            } as unknown as crypto.Hmac);
        });

        it('should send an unsigned message to the WebSocket server', async () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const sendSpy = jest.spyOn(wsAPI as any, 'send').mockResolvedValue('mockResponse');

            const method = 'testMethod';
            const options = { param1: 'value1' };
            const response = await wsAPI.sendMessage(method, options);

            expect(sendSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.any(String),
                true,
                configuration.timeout,
                wsAPI.connectionPool[0]
            );
            expect(response).toBe('mockResponse');
        });

        it('should send a message with an API key', async () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const sendSpy = jest.spyOn(wsAPI as any, 'send').mockResolvedValue('mockResponse');

            const method = 'testMethod';
            const options = { param1: 'value1' };
            const response = await wsAPI.sendMessage(method, options, { withApiKey: true });

            const sentPayload = JSONParse(sendSpy.mock.calls[0][0] as string);
            expect(sentPayload.params.apiKey).toBe(configuration.apiKey);

            expect(sendSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.any(String),
                true,
                configuration.timeout,
                wsAPI.connectionPool[0]
            );
            expect(response).toBe('mockResponse');
        });

        it('should send a signed message to the WebSocket server', async () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const sendSpy = jest.spyOn(wsAPI as any, 'send').mockResolvedValue('mockResponse');

            const method = 'testMethod';
            const options = { param1: 'value1' };
            const response = await wsAPI.sendMessage(method, options, { isSigned: true });

            const sentPayload = JSONParse(sendSpy.mock.calls[0][0] as string);
            expect(sentPayload.params.timestamp).toBeDefined();
            expect(sentPayload.params.signature).toBe('mock-signature');

            expect(sendSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.any(String),
                true,
                configuration.timeout,
                wsAPI.connectionPool[0]
            );
            expect(response).toBe('mockResponse');
        });

        it('should send a signed message with an API key', async () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const sendSpy = jest.spyOn(wsAPI as any, 'send').mockResolvedValue('mockResponse');

            const method = 'testMethod';
            const options = { param1: 'value1' };
            const response = await wsAPI.sendMessage(method, options, {
                withApiKey: true,
                isSigned: true,
            });

            const sentPayload = JSONParse(sendSpy.mock.calls[0][0] as string);
            expect(sentPayload.params.apiKey).toBe(configuration.apiKey);
            expect(sentPayload.params.timestamp).toBeDefined();
            expect(sentPayload.params.signature).toBe('mock-signature');

            expect(sendSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.any(String),
                true,
                configuration.timeout,
                wsAPI.connectionPool[0]
            );
            expect(response).toBe('mockResponse');
        });

        it('should send a message to the WebSocket server, skipping signature generation if session is logged on and autoSessionReLogon=true', async () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const sendSpy = jest.spyOn(wsAPI as any, 'send').mockResolvedValue('mockResponse');

            wsAPI.configuration.autoSessionReLogon = true;
            wsAPI.connectionPool[0].isSessionLoggedOn = true;

            const method = 'testMethod';
            const options = { param1: 'value1' };
            const response = await wsAPI.sendMessage(method, options, { isSigned: true });

            const sentPayload = JSONParse(sendSpy.mock.calls[0][0] as string);
            expect(sentPayload.params.timestamp).toBeDefined();
            expect(sentPayload.params.signature).toBeUndefined();

            expect(sendSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.any(String),
                true,
                configuration.timeout,
                wsAPI.connectionPool[0]
            );
            expect(response).toBe('mockResponse');
        });

        it('should send a signed message to the WebSocket server, without skipping signature generation if session is logged on and autoSessionReLogon=false', async () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const sendSpy = jest.spyOn(wsAPI as any, 'send').mockResolvedValue('mockResponse');

            wsAPI.configuration.autoSessionReLogon = false;
            wsAPI.connectionPool[0].isSessionLoggedOn = true;

            const method = 'testMethod';
            const options = { param1: 'value1' };
            const response = await wsAPI.sendMessage(method, options, { isSigned: true });

            const sentPayload = JSONParse(sendSpy.mock.calls[0][0] as string);
            expect(sentPayload.params.timestamp).toBeDefined();
            expect(sentPayload.params.signature).toBe('mock-signature');

            expect(sendSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.any(String),
                true,
                configuration.timeout,
                wsAPI.connectionPool[0]
            );
            expect(response).toBe('mockResponse');
        });

        it('should send a signed message to all available connections when isSessionLogon=true', async () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const sendSpy = jest.spyOn(wsAPI as any, 'send').mockResolvedValue('mockResponse');

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).mode = 'pool';
            wsAPI.configuration.autoSessionReLogon = true;

            const method = 'sessionLogonMethod';
            const options = { param1: 'value1' };
            const response = await wsAPI.sendMessage(method, options, {
                isSigned: true,
                isSessionLogon: true,
            });

            expect(Array.isArray(response)).toBe(true);
            expect(response.length).toBe(connectionPool.length);
            expect(sendSpy).toHaveBeenCalledTimes(connectionPool.length);

            connectionPool.forEach((conn, idx) => {
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const [rawPayload, _idArg, promiseArg, timeoutArg, connectionArg] =
                    sendSpy.mock.calls[idx];
                const sent = JSONParse(rawPayload as string);

                expect(typeof sent.id).toBe('string');
                expect(sent.method).toBe(method);
                expect(sent.params.param1).toBe('value1');
                expect(sent.params.timestamp).toBeDefined();
                expect(sent.params.signature).toBe('mock-signature');
                expect(sent.params.apiKey).toBe('test-api-key');
                expect(promiseArg).toBe(true);
                expect(timeoutArg).toBe(configuration.timeout);
                expect(connectionArg).toBe(conn);
                expect(conn.isSessionLoggedOn).toBe(true);
                expect(conn.sessionLogonReq).toStrictEqual({
                    method,
                    payload: { param1: 'value1' },
                    options: { isSigned: true, isSessionLogon: true },
                });
            });
        });

        it('should send a signed message to all available connections when isSessionLogout=false', async () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const sendSpy = jest.spyOn(wsAPI as any, 'send').mockResolvedValue('mockResponse');

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).mode = 'pool';
            wsAPI.configuration.autoSessionReLogon = true;

            const method = 'sessionLogoutMethod';
            const options = { param1: 'value1' };
            const response = await wsAPI.sendMessage(method, options, {
                isSigned: true,
                isSessionLogout: true,
            });

            expect(Array.isArray(response)).toBe(true);
            expect(response.length).toBe(connectionPool.length);
            expect(sendSpy).toHaveBeenCalledTimes(connectionPool.length);

            connectionPool.forEach((conn, idx) => {
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const [rawPayload, _idArg, promiseArg, timeoutArg, connectionArg] =
                    sendSpy.mock.calls[idx];
                const sent = JSONParse(rawPayload as string);

                expect(typeof sent.id).toBe('string');
                expect(sent.method).toBe(method);
                expect(sent.params.param1).toBe('value1');
                expect(sent.params.timestamp).toBeDefined();
                expect(sent.params.signature).toBe('mock-signature');
                expect(sent.params.apiKey).toBe('test-api-key');
                expect(promiseArg).toBe(true);
                expect(timeoutArg).toBe(configuration.timeout);
                expect(connectionArg).toBe(conn);
                expect(conn.isSessionLoggedOn).toBe(false);
                expect(conn.sessionLogonReq).toBeUndefined();
            });
        });

        it('should throw an error if not connected', async () => {
            jest.spyOn(wsAPI, 'isConnected').mockReturnValue(false);

            await expect(wsAPI.sendMessage('testMethod')).rejects.toThrowError('Not connected');
        });
    });

    describe('onMessage()', () => {
        it('should resolve pending requests with a valid response', () => {
            const connection = connectionPool[0];
            connection.pendingRequests.set('test-id', {
                resolve: jest.fn(),
                reject: jest.fn(),
            });

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage(
                JSON.stringify({ id: 'test-id', status: 200, data: 'success' }),
                connection
            );

            const pendingRequest = connection.pendingRequests.get('test-id');
            expect(pendingRequest).toBeUndefined();
        });

        it('should resolve with data from `result` when present', () => {
            const connection = connectionPool[0];
            const mockResolve = jest.fn();
            const mockReject = jest.fn();
            connection.pendingRequests.set('test-id', { resolve: mockResolve, reject: mockReject });

            const testResult = { foo: 'bar' };
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage(
                JSON.stringify({ id: 'test-id', status: 200, result: testResult }),
                connection
            );

            expect(mockResolve).toHaveBeenCalledTimes(1);
            expect(mockResolve).toHaveBeenCalledWith({ data: testResult });

            expect(mockReject).not.toHaveBeenCalled();
        });

        it('should resolve with data from `response` when `result` is missing', () => {
            const connection = connectionPool[0];
            const mockResolve = jest.fn();
            const mockReject = jest.fn();
            connection.pendingRequests.set('test-id', { resolve: mockResolve, reject: mockReject });

            const testResponse = [1, 2, 3];
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage(
                JSON.stringify({ id: 'test-id', status: 200, response: testResponse }),
                connection
            );

            expect(mockResolve).toHaveBeenCalledTimes(1);
            expect(mockResolve).toHaveBeenCalledWith({ data: testResponse });
            expect(mockReject).not.toHaveBeenCalled();
        });

        it('should include `rateLimits` in the resolved value when provided', () => {
            const connection = connectionPool[0];
            const mockResolve = jest.fn();
            connection.pendingRequests.set('test-id', { resolve: mockResolve, reject: jest.fn() });

            const rl = [
                {
                    rateLimitType: 'REQUEST_WEIGHT',
                    interval: 'MINUTE',
                    intervalNum: 1,
                    limit: 1200,
                },
            ];
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage(
                JSON.stringify({ id: 'test-id', status: 200, result: 'ok', rateLimits: rl }),
                connection
            );

            expect(mockResolve).toHaveBeenCalledWith({
                data: 'ok',
                rateLimits: rl,
            });
        });

        it('should call all stream callbacks for user data event messages', () => {
            const callback1 = jest.fn();

            wsAPI.streamCallbackMap.set('random-id-1', new Set([callback1]));

            const eventMessage = {
                event: {
                    e: 'accountUpdate',
                    E: 123456789,
                    a: {
                        B: [{ a: 'BTC', f: '0.001', l: '0.000' }],
                    },
                },
            };

            // @ts-expect-error: access private member for testing
            wsAPI.onMessage(JSON.stringify(eventMessage), connectionPool[0]);

            expect(callback1).toHaveBeenCalledTimes(1);
            expect(callback1).toHaveBeenCalledWith(eventMessage.event);
        });

        it('should reject pending requests with an error response', () => {
            const connection = connectionPool[0];
            connection.pendingRequests.set('test-id', {
                resolve: jest.fn(),
                reject: jest.fn(),
            });

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage(
                JSON.stringify({ id: 'test-id', status: 400, message: 'Error occurred' }),
                connection
            );

            const pendingRequest = connection.pendingRequests.get('test-id');
            expect(pendingRequest).toBeUndefined();
        });

        it('should log a warning for unknown responses', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage(
                JSON.stringify({ id: 'unknown-id', status: 200, data: 'success' }),
                connectionPool[0]
            );

            expect(mockLogger.warn).toHaveBeenCalledWith(
                'Received response for unknown or timed-out request:',
                expect.objectContaining({ id: 'unknown-id' })
            );
        });

        it('should log an error for invalid JSON messages', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage('invalid-json', connectionPool[0]);

            expect(mockLogger.error).toHaveBeenCalledWith(
                'Failed to parse WebSocket message:',
                'invalid-json',
                expect.any(SyntaxError)
            );
        });

        it('should initiate renewal when receiving a serverShutdown event', () => {
            const connection = connectionPool[0];
            const initConnectSpy = jest.spyOn(wsAPI as never, 'initConnect');

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage(
                JSON.stringify({
                    event: { e: 'serverShutdown' },
                }),
                connection
            );

            expect(mockLogger.warn).toHaveBeenCalledWith(
                `Received serverShutdown event on connection ${connection.id}.`
            );
            expect(initConnectSpy).toHaveBeenCalledWith(
                expect.stringContaining('wss://ws-api.binance.com:443/ws-api/v3'),
                true,
                connection
            );
        });

        it('should still emit message event on API serverShutdown message', () => {
            const connection = connectionPool[0];
            const messageListener = jest.fn();

            wsAPI.on('message', messageListener);

            const payload = JSON.stringify({ event: { e: 'serverShutdown' } });

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage(payload, connection);

            expect(messageListener).toHaveBeenCalledWith(payload, connection);
        });

        it('should not initiate renewal on serverShutdown when renewal is already pending', () => {
            const connection = connectionPool[0];
            connection.renewalPending = true;

            const initConnectSpy = jest.spyOn(wsAPI as never, 'initConnect');

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage(
                JSON.stringify({
                    event: { e: 'serverShutdown' },
                }),
                connection
            );

            expect(initConnectSpy).not.toHaveBeenCalled();
        });

        it('should not initiate renewal on serverShutdown when close was initiated', () => {
            const connection = connectionPool[0];
            connection.closeInitiated = true;

            const initConnectSpy = jest.spyOn(wsAPI as never, 'initConnect');

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage(
                JSON.stringify({
                    event: { e: 'serverShutdown' },
                }),
                connection
            );

            expect(initConnectSpy).not.toHaveBeenCalled();
        });

        it('should not initiate renewal for non-serverShutdown API events', () => {
            const connection = connectionPool[0];
            const initConnectSpy = jest.spyOn(wsAPI as never, 'initConnect');

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage(
                JSON.stringify({
                    event: { e: 'executionReport' },
                }),
                connection
            );

            expect(initConnectSpy).not.toHaveBeenCalled();
        });

        it('should not initiate renewal for malformed API payload', () => {
            const connection = connectionPool[0];
            const initConnectSpy = jest.spyOn(wsAPI as never, 'initConnect');

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI as any).onMessage('{invalid-json', connection);

            expect(initConnectSpy).not.toHaveBeenCalled();
            expect(mockLogger.error).toHaveBeenCalled();
        });
    });

    describe('prepareURL()', () => {
        it('should return the base WebSocket URL if no timeUnit is configured', () => {
            const wsURL = 'wss://ws-api.binance.com:443/ws-api/v3';
            const result = wsAPI['prepareURL'](wsURL);

            expect(result).toBe(wsURL);
        });

        it('should append the timeUnit parameter to the URL if configured', () => {
            wsAPI.configuration.timeUnit = 'MILLISECOND';
            const wsURL = 'wss://ws-api.binance.com:443/ws-api/v3';
            const result = wsAPI['prepareURL'](wsURL);

            expect(result).toBe(`${wsURL}?timeUnit=MILLISECOND`);
        });

        it('should handle URLs that already have query parameters', () => {
            wsAPI.configuration.timeUnit = 'MILLISECOND';
            const wsURL = 'wss://ws-api.binance.com:443/ws-api/v3?existingParam=value';
            const result = wsAPI['prepareURL'](wsURL);

            expect(result).toBe(`${wsURL}&timeUnit=MILLISECOND`);
        });

        it('should log an error if timeUnit validation fails', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsAPI.configuration as any).timeUnit = 'invalid';

            const wsURL = 'wss://ws-api.binance.com:443/ws-api/v3';
            const result = wsAPI['prepareURL'](wsURL);

            expect(result).toBe(wsURL);
            expect(mockLogger.error).toHaveBeenCalledWith(expect.any(Error));
        });
    });
});

describe('WebsocketStreamsBase', () => {
    let wsStreams: WebsocketStreamsBase;
    let mockLogger: jest.Mocked<Logger>;
    let connectionPool: WebsocketConnection[];
    let mockWs: jest.Mocked<WebSocketClient> & EventEmitter;
    let configuration: ConfigurationWebsocketStreams;

    beforeEach(() => {
        jest.useFakeTimers();

        mockWs = createMockWebSocket(WebSocketClient.OPEN);

        mockLogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
            getInstance: jest.fn().mockReturnThis(),
        } as unknown as jest.Mocked<Logger>;

        (Logger.getInstance as jest.MockedFunction<typeof Logger.getInstance>).mockReturnValue(
            mockLogger
        );

        (WebSocketClient as jest.MockedClass<typeof WebSocketClient>).mockImplementation(() =>
            createMockWebSocket(WebSocketClient.OPEN)
        );

        connectionPool = [
            {
                id: 'b72e4deb66bf22b97b6193f688d233151',
                ws: createMockWebSocket(WebSocketClient.CLOSED),
                closeInitiated: false,
                reconnectionPending: false,
                renewalPending: false,
                pendingRequests: new Map(),
                pendingSubscriptions: [],
            },
            {
                id: 'b72e4deb66bf22b97b6193f688d233152',
                ws: createMockWebSocket(WebSocketClient.CLOSED),
                closeInitiated: false,
                reconnectionPending: false,
                renewalPending: false,
                pendingRequests: new Map(),
                pendingSubscriptions: [],
            },
        ];

        configuration = { wsURL: 'wss://test.com', mode: 'pool', poolSize: 2 };

        wsStreams = new WebsocketStreamsBase(configuration);
    });

    afterEach(() => {
        jest.clearAllMocks();
        jest.clearAllTimers();
    });

    describe('ensurePoolSizeForUrlPaths()', () => {
        it('should not modify pool when urlPaths is empty', () => {
            const cfg: ConfigurationWebsocketStreams = {
                wsURL: 'wss://test.com',
                mode: 'pool',
                poolSize: 2,
            };
            const initialPool: WebsocketConnection[] = [
                {
                    id: 'c1',
                    ws: createMockWebSocket(WebSocketClient.CLOSED),
                    closeInitiated: false,
                    reconnectionPending: false,
                    renewalPending: false,
                    pendingRequests: new Map(),
                    pendingSubscriptions: [],
                },
            ];

            const ws = new WebsocketStreamsBase(cfg, initialPool, []);
            expect(ws.connectionPool).toHaveLength(1);
            expect(ws.connectionPool[0].id).toBe('c1');
        });

        it('should expand pool to basePoolSize * urlPaths.length in pool mode', () => {
            const cfg: ConfigurationWebsocketStreams = {
                wsURL: 'wss://test.com',
                mode: 'pool',
                poolSize: 2,
            };
            const initialPool: WebsocketConnection[] = [
                {
                    id: 'c1',
                    ws: createMockWebSocket(WebSocketClient.CLOSED),
                    closeInitiated: false,
                    reconnectionPending: false,
                    renewalPending: false,
                    pendingRequests: new Map(),
                    pendingSubscriptions: [],
                },
                {
                    id: 'c2',
                    ws: createMockWebSocket(WebSocketClient.CLOSED),
                    closeInitiated: false,
                    reconnectionPending: false,
                    renewalPending: false,
                    pendingRequests: new Map(),
                    pendingSubscriptions: [],
                },
            ];

            const urlPaths = ['p1', 'p2', 'p3'];
            const ws = new WebsocketStreamsBase(cfg, initialPool, urlPaths);

            expect(ws.connectionPool).toHaveLength(6);
            expect(ws.connectionPool[0].id).toBe('c1');
            expect(ws.connectionPool[1].id).toBe('c2');

            ws.connectionPool.slice(2).forEach((c) => {
                expect(typeof c.id).toBe('string');
                expect(c.id.length).toBeGreaterThan(0);
                expect(c.closeInitiated).toBe(false);
                expect(c.reconnectionPending).toBe(false);
                expect(c.renewalPending).toBe(false);
                expect(c.pendingRequests).toBeInstanceOf(Map);
                expect(c.pendingSubscriptions).toEqual([]);
            });
        });

        it('should expand pool to 1 * urlPaths.length in single mode', () => {
            const cfg: ConfigurationWebsocketStreams = { wsURL: 'wss://test.com', mode: 'single' };
            const initialPool: WebsocketConnection[] = [
                {
                    id: 'c1',
                    ws: createMockWebSocket(WebSocketClient.CLOSED),
                    closeInitiated: false,
                    reconnectionPending: false,
                    renewalPending: false,
                    pendingRequests: new Map(),
                    pendingSubscriptions: [],
                },
            ];

            const urlPaths = ['p1', 'p2', 'p3'];
            const ws = new WebsocketStreamsBase(cfg, initialPool, urlPaths);

            expect(ws.connectionPool).toHaveLength(3);
        });

        it('should not shrink the pool if it is already larger than expected', () => {
            const cfg: ConfigurationWebsocketStreams = {
                wsURL: 'wss://test.com',
                mode: 'pool',
                poolSize: 2,
            };
            const urlPaths = ['p1', 'p2'];

            const oversizedPool: WebsocketConnection[] = Array.from({ length: 7 }, (_, i) => ({
                id: `c${i}`,
                ws: createMockWebSocket(WebSocketClient.CLOSED),
                closeInitiated: false,
                reconnectionPending: false,
                renewalPending: false,
                pendingRequests: new Map(),
                pendingSubscriptions: [],
            }));

            const ws = new WebsocketStreamsBase(cfg, oversizedPool, urlPaths);

            expect(ws.connectionPool).toHaveLength(7);
        });

        it('should treat missing poolSize in pool mode as 1', () => {
            const cfg: ConfigurationWebsocketStreams = { wsURL: 'wss://test.com', mode: 'pool' };
            const initialPool: WebsocketConnection[] = [
                {
                    id: 'c1',
                    ws: createMockWebSocket(WebSocketClient.CLOSED),
                    closeInitiated: false,
                    reconnectionPending: false,
                    renewalPending: false,
                    pendingRequests: new Map(),
                    pendingSubscriptions: [],
                },
            ];

            const urlPaths = ['p1', 'p2', 'p3', 'p4'];
            const ws = new WebsocketStreamsBase(cfg, initialPool, urlPaths);

            expect(ws.connectionPool).toHaveLength(4);
        });

        it('should preserve existing pool object references when expanding', () => {
            const cfg: ConfigurationWebsocketStreams = {
                wsURL: 'wss://test.com',
                mode: 'pool',
                poolSize: 2,
            };
            const existing: WebsocketConnection[] = [
                {
                    id: 'c1',
                    ws: createMockWebSocket(WebSocketClient.CLOSED),
                    closeInitiated: false,
                    reconnectionPending: false,
                    renewalPending: false,
                    pendingRequests: new Map(),
                    pendingSubscriptions: [],
                },
            ];

            const firstRef = existing[0];
            const urlPaths = ['p1', 'p2'];
            const ws = new WebsocketStreamsBase(cfg, existing, urlPaths);

            expect(ws.connectionPool[0]).toBe(firstRef);
            expect(ws.connectionPool).toHaveLength(4);
        });
    });

    describe('subscribe()', () => {
        beforeEach(() => {
            wsStreams.connectionPool.forEach((connection) => {
                connection.ws = createMockWebSocket(WebSocketClient.OPEN);
                connection.closeInitiated = false;
                connection.reconnectionPending = false;
                connection.pendingSubscriptions = [];
            });
        });

        it('should assign streams to connections and initiate subscriptions', () => {
            wsStreams.subscribe('stream1');
            wsStreams.subscribe('stream2');

            expect(wsStreams['streamConnectionMap'].get('stream1')).toBe(
                wsStreams.connectionPool[0]
            );
            expect(wsStreams['streamConnectionMap'].get('stream2')).toBe(
                wsStreams.connectionPool[1]
            );
            expect(wsStreams.connectionPool[0].pendingSubscriptions?.length).toBe(0);
            expect(wsStreams.connectionPool[1].pendingSubscriptions?.length).toBe(0);
        });

        it('should queue subscriptions for connections not ready', () => {
            wsStreams.connectionPool[0].ws = createMockWebSocket(WebSocketClient.CONNECTING);

            wsStreams.subscribe('stream1');

            expect(wsStreams.connectionPool[0].pendingSubscriptions).toEqual(['stream1']);
            expect(mockLogger.info).toHaveBeenCalledWith(
                `Connection ${wsStreams.connectionPool[0].id} is not ready. Queuing subscription for streams: stream1`
            );
        });

        it('should process queued subscriptions once connection is open', () => {
            wsStreams.subscribe(['stream1', 'stream2']);
            wsStreams.connectionPool[0].ws?.emit('open');

            expect(wsStreams.connectionPool[0].pendingSubscriptions).toEqual([]);
        });

        it('should send subscription payload for active connections', () => {
            wsStreams.subscribe('stream1');
            jest.advanceTimersByTime(1000);
            wsStreams.subscribe('stream2');
            jest.advanceTimersByTime(1000);
            wsStreams.subscribe('stream3');

            expect(mockLogger.debug).toHaveBeenCalledTimes(3);
            expect(mockLogger.debug).toHaveBeenCalledWith('SUBSCRIBE', expect.any(Object));
        });

        it('should send subscription payload for active connections with a custom string id', () => {
            wsStreams.subscribe('stream1', 'b72e4deb66bf22b97b6193f688d23315');

            expect(mockLogger.debug).toHaveBeenCalledTimes(1);
            expect(mockLogger.debug).toHaveBeenCalledWith('SUBSCRIBE', {
                id: 'b72e4deb66bf22b97b6193f688d23315',
                method: 'SUBSCRIBE',
                params: ['stream1'],
            });
        });

        it('should send subscription payload for active connections with a custom integer id', () => {
            wsStreams.subscribe('stream1', 123456789);

            expect(mockLogger.debug).toHaveBeenCalledTimes(1);
            expect(mockLogger.debug).toHaveBeenCalledWith('SUBSCRIBE', {
                id: 123456789,
                method: 'SUBSCRIBE',
                params: ['stream1'],
            });
        });

        it('should handle bulk subscriptions efficiently', () => {
            const streams = Array.from({ length: 100 }, (_, i) => `stream${i}`);
            wsStreams.subscribe(streams);

            streams.forEach((stream) => {
                expect(wsStreams['streamConnectionMap'].has(stream)).toBe(true);
            });
        });

        it('should handle empty subscriptions gracefully', () => {
            wsStreams.subscribe([]);
            expect(mockLogger.debug).not.toHaveBeenCalledWith('SUBSCRIBE', expect.any(Object));
        });

        it('should not send duplicate subscription requests for the same stream', () => {
            wsStreams.subscribe('stream1');
            wsStreams.subscribe('stream1');

            expect(wsStreams['streamConnectionMap'].get('stream1')).toBeDefined();
            expect(mockLogger.debug).toHaveBeenCalledTimes(1);
        });

        describe('with urlPath', () => {
            beforeEach(() => {
                configuration = { wsURL: 'wss://test.com', mode: 'pool', poolSize: 2 };

                const pool = Array.from({ length: 4 }, (_, i) => ({
                    id: `c${i + 1}`,
                    ws: createMockWebSocket(WebSocketClient.OPEN),
                    closeInitiated: false,
                    reconnectionPending: false,
                    renewalPending: false,
                    pendingRequests: new Map(),
                    pendingSubscriptions: [],
                }));

                wsStreams = new WebsocketStreamsBase(configuration, pool, ['path1', 'path2']);
                wsStreams.connectionPool.slice(0, 2).forEach((c) => (c.urlPath = 'path1'));
                wsStreams.connectionPool.slice(2, 4).forEach((c) => (c.urlPath = 'path2'));
                wsStreams.connectionPool.forEach(
                    (c) => (c.ws = createMockWebSocket(WebSocketClient.OPEN))
                );

                jest.clearAllMocks();
            });

            it('should store mapping under urlPath-scoped key (urlPath::stream)', () => {
                wsStreams.subscribe('stream1', undefined, 'path1');

                expect(wsStreams['streamConnectionMap'].has('path1::stream1')).toBe(true);
                expect(wsStreams['streamConnectionMap'].has('stream1')).toBe(false);
            });

            it('should keep urlPath isolation for same stream name under different urlPaths', () => {
                wsStreams.subscribe('stream1', undefined, 'path1');
                wsStreams.subscribe('stream1', undefined, 'path2');

                const c1 = wsStreams['streamConnectionMap'].get('path1::stream1');
                const c2 = wsStreams['streamConnectionMap'].get('path2::stream1');

                expect(c1).toBeDefined();
                expect(c2).toBeDefined();
                expect(c1).not.toBe(c2);

                expect(c1?.urlPath).toBe('path1');
                expect(c2?.urlPath).toBe('path2');
            });

            it('should not send duplicate subscription for the same urlPath::stream', () => {
                wsStreams.subscribe('stream1', undefined, 'path1');
                wsStreams.subscribe('stream1', undefined, 'path1');

                const subscribeCalls = (mockLogger.debug as jest.Mock).mock.calls.filter(
                    (c) => c[0] === 'SUBSCRIBE'
                );
                expect(subscribeCalls.length).toBe(1);

                expect(wsStreams['streamConnectionMap'].has('path1::stream1')).toBe(true);
            });

            it('should allow same stream name in different urlPaths (two SUBSCRIBE calls)', () => {
                wsStreams.subscribe('stream1', undefined, 'path1');
                wsStreams.subscribe('stream1', undefined, 'path2');

                const subscribeCalls = (mockLogger.debug as jest.Mock).mock.calls.filter(
                    (c) => c[0] === 'SUBSCRIBE'
                );
                expect(subscribeCalls.length).toBe(2);

                expect(wsStreams['streamConnectionMap'].has('path1::stream1')).toBe(true);
                expect(wsStreams['streamConnectionMap'].has('path2::stream1')).toBe(true);
            });

            it('should queue subscriptions when urlPath subset connections are not ready', () => {
                wsStreams.connectionPool.slice(0, 2).forEach((c) => {
                    c.ws = createMockWebSocket(WebSocketClient.CONNECTING);
                });

                wsStreams.subscribe('stream1', undefined, 'path1');

                const conn = wsStreams['streamConnectionMap'].get('path1::stream1');
                expect(conn).toBeDefined();
                expect(conn?.urlPath).toBe('path1');

                expect(conn?.pendingSubscriptions).toEqual(['stream1']);
                expect(mockLogger.info).toHaveBeenCalledWith(
                    `Connection ${conn!.id} is not ready. Queuing subscription for streams: stream1`
                );

                expect(mockLogger.debug).not.toHaveBeenCalledWith('SUBSCRIBE', expect.any(Object));
            });

            it('should not affect other urlPath subset when one subset is not ready', () => {
                wsStreams.connectionPool.slice(0, 2).forEach((c) => {
                    c.ws = createMockWebSocket(WebSocketClient.CONNECTING);
                });

                wsStreams.subscribe('stream1', undefined, 'path1');
                wsStreams.subscribe('stream1', undefined, 'path2');

                const subscribeCalls = (mockLogger.debug as jest.Mock).mock.calls.filter(
                    (c) => c[0] === 'SUBSCRIBE'
                );
                expect(subscribeCalls.length).toBe(1);
                expect(wsStreams['streamConnectionMap'].has('path1::stream1')).toBe(true);
                expect(wsStreams['streamConnectionMap'].has('path2::stream1')).toBe(true);

                const c1 = wsStreams['streamConnectionMap'].get('path1::stream1');
                const c2 = wsStreams['streamConnectionMap'].get('path2::stream1');
                expect(c1?.pendingSubscriptions).toEqual(['stream1']);
                expect(c2?.pendingSubscriptions).toEqual([]);
            });
        });
    });

    describe('unsubscribe()', () => {
        beforeEach(() => {
            wsStreams.connectionPool.forEach((connection) => {
                connection.ws = createMockWebSocket(WebSocketClient.OPEN);
                connection.closeInitiated = false;
                connection.reconnectionPending = false;
                connection.pendingSubscriptions = [];
            });

            jest.clearAllMocks();
        });

        it('should send an unsubscribe payload for active connections', () => {
            wsStreams['streamConnectionMap'].set('stream1', connectionPool[0]);
            Object.defineProperty(connectionPool[0].ws, 'readyState', {
                value: WebSocketClient.OPEN,
            });

            wsStreams.unsubscribe('stream1');

            expect(mockLogger.debug).toHaveBeenCalledWith('UNSUBSCRIBE', expect.any(Object));
            expect(wsStreams['streamConnectionMap'].has('stream1')).toBe(false);
        });

        it('should send an unsubscribe payload for active connections with a custom string id', () => {
            wsStreams['streamConnectionMap'].set('stream1', connectionPool[0]);
            Object.defineProperty(connectionPool[0].ws, 'readyState', {
                value: WebSocketClient.OPEN,
            });

            wsStreams.unsubscribe('stream1', 'b72e4deb66bf22b97b6193f688d23315');

            expect(mockLogger.debug).toHaveBeenCalledWith('UNSUBSCRIBE', {
                id: 'b72e4deb66bf22b97b6193f688d23315',
                method: 'UNSUBSCRIBE',
                params: ['stream1'],
            });
            expect(wsStreams['streamConnectionMap'].has('stream1')).toBe(false);
        });

        it('should send an unsubscribe payload for active connections with a custom integer id', () => {
            wsStreams['streamConnectionMap'].set('stream1', connectionPool[0]);
            Object.defineProperty(connectionPool[0].ws, 'readyState', {
                value: WebSocketClient.OPEN,
            });

            wsStreams.unsubscribe('stream1', 123456789);

            expect(mockLogger.debug).toHaveBeenCalledWith('UNSUBSCRIBE', {
                id: 123456789,
                method: 'UNSUBSCRIBE',
                params: ['stream1'],
            });
            expect(wsStreams['streamConnectionMap'].has('stream1')).toBe(false);
        });

        it('should not send an unsubscribe payload if stream is subscribed twice and callbacks exist', () => {
            wsStreams['streamConnectionMap'].set('stream1', connectionPool[0]);
            wsStreams['streamCallbackMap'].set('stream1', new Set());
            wsStreams['streamCallbackMap'].get('stream1')?.add(jest.fn());
            wsStreams['streamCallbackMap'].get('stream1')?.add(jest.fn());

            Object.defineProperty(connectionPool[0].ws, 'readyState', {
                value: WebSocketClient.OPEN,
            });

            wsStreams.unsubscribe('stream1');

            expect(mockLogger.debug).not.toHaveBeenCalledWith('UNSUBSCRIBE', expect.any(Object));
            expect(wsStreams['streamConnectionMap'].has('stream1')).toBe(true);
            expect(wsStreams['streamCallbackMap'].has('stream1')).toBe(true);
        });

        it('should log a warning for streams not associated with active connections', () => {
            wsStreams.unsubscribe('stream1');

            expect(mockLogger.warn).toHaveBeenCalledWith(
                'Stream stream1 not associated with an active connection.'
            );
        });

        describe('with urlPath', () => {
            beforeEach(() => {
                configuration = { wsURL: 'wss://test.com', mode: 'pool', poolSize: 2 };

                const pool = Array.from({ length: 4 }, (_, i) => ({
                    id: `c${i + 1}`,
                    ws: createMockWebSocket(WebSocketClient.OPEN),
                    closeInitiated: false,
                    reconnectionPending: false,
                    renewalPending: false,
                    pendingRequests: new Map(),
                    pendingSubscriptions: [],
                    urlPath: i < 2 ? 'path1' : 'path2',
                }));

                wsStreams = new WebsocketStreamsBase(configuration, pool, ['path1', 'path2']);

                jest.clearAllMocks();
            });

            it('should send UNSUBSCRIBE and remove scoped entries when no callbacks exist', () => {
                const c = wsStreams.connectionPool[0];
                Object.defineProperty(c.ws!, 'readyState', { value: WebSocketClient.OPEN });

                wsStreams['streamConnectionMap'].set('path1::stream1', c);
                wsStreams['streamCallbackMap'].set('path1::stream1', new Set());

                wsStreams.unsubscribe('stream1', undefined, 'path1');

                expect(mockLogger.debug).toHaveBeenCalledWith('UNSUBSCRIBE', expect.any(Object));
                expect(wsStreams['streamConnectionMap'].has('path1::stream1')).toBe(false);
                expect(wsStreams['streamCallbackMap'].has('path1::stream1')).toBe(false);
            });

            it('should NOT send UNSUBSCRIBE if callbacks exist for scoped key', () => {
                const c = wsStreams.connectionPool[0];
                Object.defineProperty(c.ws!, 'readyState', { value: WebSocketClient.OPEN });

                wsStreams['streamConnectionMap'].set('path1::stream1', c);
                wsStreams['streamCallbackMap'].set(
                    'path1::stream1',
                    new Set([jest.fn(), jest.fn()])
                );

                wsStreams.unsubscribe('stream1', undefined, 'path1');

                expect(mockLogger.debug).not.toHaveBeenCalledWith(
                    'UNSUBSCRIBE',
                    expect.any(Object)
                );
                expect(wsStreams['streamConnectionMap'].has('path1::stream1')).toBe(true);
                expect(wsStreams['streamCallbackMap'].has('path1::stream1')).toBe(true);
            });

            it('should keep urlPath isolation: unsub path1 does not remove path2 mapping', () => {
                const c1 = wsStreams.connectionPool[0];
                const c2 = wsStreams.connectionPool[2];
                Object.defineProperty(c1.ws!, 'readyState', { value: WebSocketClient.OPEN });
                Object.defineProperty(c2.ws!, 'readyState', { value: WebSocketClient.OPEN });

                wsStreams['streamConnectionMap'].set('path1::stream1', c1);
                wsStreams['streamConnectionMap'].set('path2::stream1', c2);
                wsStreams['streamCallbackMap'].set('path1::stream1', new Set());
                wsStreams['streamCallbackMap'].set('path2::stream1', new Set([jest.fn()]));

                wsStreams.unsubscribe('stream1', undefined, 'path1');

                expect(wsStreams['streamConnectionMap'].has('path1::stream1')).toBe(false);
                expect(wsStreams['streamCallbackMap'].has('path1::stream1')).toBe(false);
                expect(wsStreams['streamConnectionMap'].has('path2::stream1')).toBe(true);
                expect(wsStreams['streamCallbackMap'].has('path2::stream1')).toBe(true);
            });

            it('should log warning when scoped key not associated with active connection', () => {
                wsStreams.unsubscribe('stream1', undefined, 'path1');

                expect(mockLogger.warn).toHaveBeenCalledWith(
                    'Stream stream1 not associated with an active connection.'
                );
            });

            it('should send UNSUBSCRIBE with a custom string id (scoped)', () => {
                const c = wsStreams.connectionPool[0];
                Object.defineProperty(c.ws!, 'readyState', { value: WebSocketClient.OPEN });

                wsStreams['streamConnectionMap'].set('path1::stream1', c);
                wsStreams['streamCallbackMap'].set('path1::stream1', new Set());

                wsStreams.unsubscribe('stream1', 'abc123', 'path1');

                expect(mockLogger.debug).toHaveBeenCalledWith('UNSUBSCRIBE', {
                    id: normalizeStreamId('abc123', wsStreams.streamIdIsStrictlyNumber),
                    method: 'UNSUBSCRIBE',
                    params: ['stream1'],
                });
            });

            it('should send UNSUBSCRIBE with a custom integer id (scoped)', () => {
                const c = wsStreams.connectionPool[0];
                Object.defineProperty(c.ws!, 'readyState', { value: WebSocketClient.OPEN });

                wsStreams['streamConnectionMap'].set('path1::stream1', c);
                wsStreams['streamCallbackMap'].set('path1::stream1', new Set());

                wsStreams.unsubscribe('stream1', 123456789, 'path1');

                expect(mockLogger.debug).toHaveBeenCalledWith('UNSUBSCRIBE', {
                    id: 123456789,
                    method: 'UNSUBSCRIBE',
                    params: ['stream1'],
                });
            });
        });
    });

    describe('prepareURL()', () => {
        it('should construct a valid WebSocket URL with streams (no urlPath)', () => {
            const streams = ['stream1', 'stream2'];
            const url = wsStreams['prepareURL'](streams);

            expect(url).toBe('wss://test.com/stream?streams=stream1/stream2');
        });

        it('should construct a valid WebSocket URL with streams and urlPath', () => {
            const streams = ['stream1', 'stream2'];
            const url = wsStreams['prepareURL'](streams, 'ws-api');

            expect(url).toBe('wss://test.com/ws-api/stream?streams=stream1/stream2');
        });

        it('should include streams param even if streams array is empty', () => {
            const url = wsStreams['prepareURL']([]);

            expect(url).toBe('wss://test.com/stream?streams=');
        });

        it('should append timeUnit when provided (no urlPath)', () => {
            wsStreams['configuration'].timeUnit = 'MILLISECOND';

            const streams = ['stream1', 'stream2'];
            const url = wsStreams['prepareURL'](streams);

            expect(url).toBe('wss://test.com/stream?streams=stream1/stream2&timeUnit=MILLISECOND');
        });

        it('should append timeUnit when provided (with urlPath)', () => {
            wsStreams['configuration'].timeUnit = 'MILLISECOND';

            const streams = ['stream1', 'stream2'];
            const url = wsStreams['prepareURL'](streams, 'ws-api');

            expect(url).toBe(
                'wss://test.com/ws-api/stream?streams=stream1/stream2&timeUnit=MILLISECOND'
            );
        });

        it('should not append timeUnit if validateTimeUnit throws', () => {
            wsStreams['configuration'].timeUnit = 'NOT_A_VALID_UNIT' as never;

            const streams = ['stream1'];
            const url = wsStreams['prepareURL'](streams);

            expect(url).toBe('wss://test.com/stream?streams=stream1');
            expect(mockLogger.error).toHaveBeenCalled();
        });
    });

    describe('handleStreamAssignment()', () => {
        beforeEach(() => {
            wsStreams = new WebsocketStreamsBase(configuration, connectionPool);

            Object.defineProperty(connectionPool[0].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });
            Object.defineProperty(connectionPool[1].ws!, 'readyState', {
                value: WebSocketClient.OPEN,
            });

            connectionPool[0].closeInitiated = false;
            connectionPool[0].reconnectionPending = false;
            connectionPool[1].closeInitiated = false;
            connectionPool[1].reconnectionPending = false;

            wsStreams.streamCallbackMap.clear();
            wsStreams['streamConnectionMap'].clear();
        });

        it('should initialize streamCallbackMap entries for each stream key', () => {
            wsStreams['handleStreamAssignment'](['stream1', 'stream2']);

            expect(wsStreams.streamCallbackMap.has('stream1')).toBe(true);
            expect(wsStreams.streamCallbackMap.has('stream2')).toBe(true);
            expect(wsStreams.streamCallbackMap.get('stream1')).toBeInstanceOf(Set);
            expect(wsStreams.streamCallbackMap.get('stream2')).toBeInstanceOf(Set);
        });

        it('should use urlPath-scoped keys (urlPath::stream)', () => {
            wsStreams.connectionPool[0].urlPath = 'ws-api';

            wsStreams['handleStreamAssignment'](['stream1'], 'ws-api');

            expect(wsStreams.streamCallbackMap.has('ws-api::stream1')).toBe(true);
            expect(wsStreams['streamConnectionMap'].has('ws-api::stream1')).toBe(true);
            expect(wsStreams['streamConnectionMap'].has('stream1')).toBe(false);
        });

        it('should assign streams to new connections if no existing assignment exists (round-robin)', () => {
            const connectionStreamMap = wsStreams['handleStreamAssignment'](['stream1', 'stream2']);

            expect(connectionStreamMap.get(connectionPool[0])).toEqual(['stream1']);
            expect(connectionStreamMap.get(connectionPool[1])).toEqual(['stream2']);

            expect(wsStreams['streamConnectionMap'].get('stream1')).toBe(connectionPool[0]);
            expect(wsStreams['streamConnectionMap'].get('stream2')).toBe(connectionPool[1]);
        });

        it('should reuse existing connections for previously assigned streams', () => {
            wsStreams['streamConnectionMap'].set('stream1', connectionPool[0]);

            const connectionStreamMap = wsStreams['handleStreamAssignment'](['stream1', 'stream2']);

            expect(connectionStreamMap.get(connectionPool[0])).toEqual(['stream1', 'stream2']);
            expect(connectionStreamMap.get(connectionPool[1])).toBeUndefined();

            expect(wsStreams['streamConnectionMap'].get('stream1')).toBe(connectionPool[0]);
            expect(wsStreams['streamConnectionMap'].get('stream2')).toBe(connectionPool[0]);
        });

        it('should re-assign stream if the previously mapped connection is closeInitiated', () => {
            wsStreams['streamConnectionMap'].set('stream1', connectionPool[0]);
            connectionPool[0].closeInitiated = true;

            const connectionStreamMap = wsStreams['handleStreamAssignment'](['stream1']);

            expect(wsStreams['streamConnectionMap'].get('stream1')).toBe(connectionPool[1]);
            expect(connectionStreamMap.get(connectionPool[1])).toEqual(['stream1']);
        });

        it('should re-assign stream if the previously mapped connection is reconnectionPending', () => {
            wsStreams['streamConnectionMap'].set('stream1', connectionPool[0]);
            connectionPool[0].reconnectionPending = true;

            const connectionStreamMap = wsStreams['handleStreamAssignment'](['stream1']);

            expect(wsStreams['streamConnectionMap'].get('stream1')).toBe(connectionPool[1]);
            expect(connectionStreamMap.get(connectionPool[1])).toEqual(['stream1']);
        });

        it('should keep urlPath isolation when same stream exists under different urlPaths', () => {
            wsStreams.connectionPool[0].urlPath = 'ws-api';
            wsStreams.connectionPool[1].urlPath = 'sapi';

            const map1 = wsStreams['handleStreamAssignment'](['stream1'], 'ws-api');
            const map2 = wsStreams['handleStreamAssignment'](['stream1'], 'sapi');

            expect(wsStreams['streamConnectionMap'].has('ws-api::stream1')).toBe(true);
            expect(wsStreams['streamConnectionMap'].has('sapi::stream1')).toBe(true);

            expect(map1.size).toBe(1);
            expect(map2.size).toBe(1);
        });

        it('should group multiple streams assigned to the same connection in the returned map', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsStreams as any, 'getConnection').mockReturnValue(connectionPool[0]);

            const connectionStreamMap = wsStreams['handleStreamAssignment'](['stream1', 'stream2']);

            expect(connectionStreamMap.get(connectionPool[0])).toEqual(['stream1', 'stream2']);
            expect(connectionStreamMap.size).toBe(1);
        });
    });

    describe('processPendingSubscriptions()', () => {
        it('should send all pending subscriptions and clear the queue', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsStreams as any, 'sendSubscriptionPayload').mockReturnValue({});
            connectionPool[0].pendingSubscriptions = ['stream1', 'stream2'];
            wsStreams['processPendingSubscriptions'](connectionPool[0]);

            expect(wsStreams['sendSubscriptionPayload']).toHaveBeenCalledWith(connectionPool[0], [
                'stream1',
                'stream2',
            ]);
            expect(connectionPool[0].pendingSubscriptions).toEqual([]);
        });

        it('should not send payload if there are no pending subscriptions', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsStreams as any, 'sendSubscriptionPayload');
            connectionPool[0].pendingSubscriptions = [];
            wsStreams['processPendingSubscriptions'](connectionPool[0]);

            expect(wsStreams['sendSubscriptionPayload']).not.toHaveBeenCalled();
            expect(connectionPool[0].pendingSubscriptions).toEqual([]);
        });
    });

    describe('sendSubscriptionPayload()', () => {
        it('should send a subscription payload for the specified streams', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsStreams as any, 'send').mockReturnValue({});

            const streams = ['stream1', 'stream2'];

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsStreams as any).sendSubscriptionPayload(connectionPool[0], streams);

            expect(wsStreams.logger.debug).toHaveBeenCalledWith('SUBSCRIBE', {
                method: 'SUBSCRIBE',
                params: streams,
                id: expect.any(String),
            });
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect((wsStreams as any).send).toHaveBeenCalledWith(
                expect.any(String),
                undefined,
                false,
                0,
                connectionPool[0]
            );
        });

        it('should send a subscription payload for the specified streams with a custom string id', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsStreams as any, 'send').mockReturnValue({});

            const streams = ['stream1', 'stream2'];

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsStreams as any).sendSubscriptionPayload(
                connectionPool[0],
                streams,
                'b72e4deb66bf22b97b6193f688d23315'
            );

            expect(wsStreams.logger.debug).toHaveBeenCalledWith('SUBSCRIBE', {
                method: 'SUBSCRIBE',
                params: streams,
                id: 'b72e4deb66bf22b97b6193f688d23315',
            });

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect((wsStreams as any).send).toHaveBeenCalledWith(
                expect.any(String),
                undefined,
                false,
                0,
                connectionPool[0]
            );
        });

        it('should send a subscription payload for the specified streams with a custom integer id', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsStreams as any, 'send').mockReturnValue({});

            const streams = ['stream1', 'stream2'];

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (wsStreams as any).sendSubscriptionPayload(connectionPool[0], streams, 123456789);

            expect(wsStreams.logger.debug).toHaveBeenCalledWith('SUBSCRIBE', {
                method: 'SUBSCRIBE',
                params: streams,
                id: 123456789,
            });

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect((wsStreams as any).send).toHaveBeenCalledWith(
                expect.any(String),
                undefined,
                false,
                0,
                connectionPool[0]
            );
        });
    });

    describe('getReconnectURL()', () => {
        beforeEach(() => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsStreams as any, 'prepareURL');
        });

        it('should return URL with streams assigned to the given connection (no urlPath)', () => {
            const url = 'wss://test-url.com';

            wsStreams['streamConnectionMap'] = new Map([
                ['stream1', connectionPool[0]],
                ['stream2', connectionPool[0]],
                ['stream3', connectionPool[1]],
            ]);

            const reconnectURL = wsStreams['getReconnectURL'](url, connectionPool[0]);

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect((wsStreams as any).prepareURL).toHaveBeenCalledWith(
                ['stream1', 'stream2'],
                undefined
            );
            expect(reconnectURL).toContain('stream1');
            expect(reconnectURL).toContain('stream2');
            expect(reconnectURL).not.toContain('stream3');
        });

        it('should include only streams for the same connection and same urlPath; strip urlPath prefix', () => {
            const url = 'wss://test-url.com';

            connectionPool[0].urlPath = 'ws-api';
            connectionPool[1].urlPath = 'ws-api';

            wsStreams['streamConnectionMap'] = new Map([
                ['ws-api::stream1', connectionPool[0]],
                ['ws-api::stream2', connectionPool[0]],
                ['ws-api::stream3', connectionPool[1]],
            ]);

            const reconnectURL = wsStreams['getReconnectURL'](url, connectionPool[0]);

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect((wsStreams as any).prepareURL).toHaveBeenCalledWith(
                ['stream1', 'stream2'],
                'ws-api'
            );
            expect(reconnectURL).toContain('stream1');
            expect(reconnectURL).toContain('stream2');
            expect(reconnectURL).not.toContain('ws-api::stream1');
            expect(reconnectURL).not.toContain('ws-api::stream2');
            expect(reconnectURL).not.toContain('stream3');
        });

        it('should not mix streams across different urlPaths even if stream names match', () => {
            const url = 'wss://test-url.com';

            connectionPool[0].urlPath = 'ws-api';
            connectionPool[1].urlPath = 'ws-api';
            const otherConn: WebsocketConnection = {
                id: 'other',
                ws: createMockWebSocket(WebSocketClient.OPEN),
                closeInitiated: false,
                reconnectionPending: false,
                renewalPending: false,
                pendingRequests: new Map(),
                pendingSubscriptions: [],
                urlPath: 'sapi',
            };

            wsStreams['streamConnectionMap'] = new Map([
                ['ws-api::bookTicker', connectionPool[0]],
                ['sapi::bookTicker', otherConn],
                ['ws-api::trade', connectionPool[0]],
            ]);

            const reconnectURL = wsStreams['getReconnectURL'](url, connectionPool[0]);

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect((wsStreams as any).prepareURL).toHaveBeenCalledWith(
                ['bookTicker', 'trade'],
                'ws-api'
            );
            expect(reconnectURL).toContain('bookTicker');
            expect(reconnectURL).toContain('trade');
            expect(reconnectURL).not.toContain('sapi::bookTicker');
        });

        it('should return URL with empty streams when no streams are assigned to the connection', () => {
            const url = 'wss://test-url.com';

            connectionPool[0].urlPath = 'ws-api';

            wsStreams['streamConnectionMap'] = new Map([['ws-api::stream1', connectionPool[1]]]);

            const reconnectURL = wsStreams['getReconnectURL'](url, connectionPool[0]);

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect((wsStreams as any).prepareURL).toHaveBeenCalledWith([], 'ws-api');
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect(reconnectURL).toBe((wsStreams as any).prepareURL([], 'ws-api'));
        });
    });

    describe('onMessage()', () => {
        it('should invoke callbacks with parsedData.data for a registered stream (no urlPath)', () => {
            const cb1 = jest.fn();
            const cb2 = jest.fn();

            wsStreams.streamCallbackMap.set('stream1', new Set([cb1, cb2]));

            const msg = JSON.stringify({ stream: 'stream1', data: { key: 'value' } });

            wsStreams['onMessage'](msg, connectionPool[0]);

            expect(cb1).toHaveBeenCalledWith({ key: 'value' });
            expect(cb2).toHaveBeenCalledWith({ key: 'value' });
        });

        it('should use urlPath-scoped key (urlPath::stream) when connection.urlPath is set', () => {
            const cb = jest.fn();

            connectionPool[0].urlPath = 'ws-api';

            wsStreams.streamCallbackMap.set('ws-api::stream1', new Set([cb]));
            const nonScoped = jest.fn();
            wsStreams.streamCallbackMap.set('stream1', new Set([nonScoped]));

            const msg = JSON.stringify({ stream: 'stream1', data: { a: 1 } });

            wsStreams['onMessage'](msg, connectionPool[0]);

            expect(cb).toHaveBeenCalledWith({ a: 1 });
            expect(nonScoped).not.toHaveBeenCalled();
        });

        it('should not invoke callbacks if stream is not registered', () => {
            const msg = JSON.stringify({ stream: 'unknownStream', data: { key: 'value' } });

            wsStreams['onMessage'](msg, connectionPool[0]);

            expect(mockLogger.error).not.toHaveBeenCalled();
        });

        it('should not throw and should not call callbacks if message has stream but missing data', () => {
            const cb = jest.fn();
            wsStreams.streamCallbackMap.set('stream1', new Set([cb]));

            const msg = JSON.stringify({ stream: 'stream1' });

            expect(() => wsStreams['onMessage'](msg, connectionPool[0])).not.toThrow();
            expect(cb).toHaveBeenCalledWith(undefined);
        });

        it('should not log error if message does not contain a stream name', () => {
            const msg = JSON.stringify({ data: { key: 'value' } });

            wsStreams['onMessage'](msg, connectionPool[0]);

            expect(mockLogger.error).not.toHaveBeenCalled();
        });

        it('should log an error if the message is invalid JSON', () => {
            const invalid = 'invalid-json';

            wsStreams['onMessage'](invalid, connectionPool[0]);

            expect(mockLogger.error).toHaveBeenCalledWith(
                'Failed to parse WebSocket message:',
                invalid,
                expect.any(SyntaxError)
            );
        });

        it('should ignore messages that do not have "stream" at the top level (e.g. combined stream payload)', () => {
            const cb = jest.fn();
            wsStreams.streamCallbackMap.set('stream1', new Set([cb]));

            const msg = JSON.stringify({ somethingElse: 'stream1', data: { x: 1 } });

            wsStreams['onMessage'](msg, connectionPool[0]);

            expect(cb).not.toHaveBeenCalled();
            expect(mockLogger.error).not.toHaveBeenCalled();
        });
    });

    describe('onOpen()', () => {
        it('should process pending subscriptions when the connection opens', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsStreams as any, 'processPendingSubscriptions');

            wsStreams['onOpen']('wss://test.com', connectionPool[0], mockWs);

            expect(wsStreams['processPendingSubscriptions']).toHaveBeenCalledWith(
                connectionPool[0]
            );
        });

        it('should call the base class `onOpen` method', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const superOnOpenSpy = jest.spyOn(WebsocketStreamsBase.prototype as any, 'onOpen');

            wsStreams['onOpen']('wss://test.com', connectionPool[0], mockWs);

            expect(superOnOpenSpy).toHaveBeenCalledWith(
                'wss://test.com',
                connectionPool[0],
                mockWs
            );
        });

        it('should handle renewal connections correctly', () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsStreams as any, 'processPendingSubscriptions');

            wsStreams['onOpen']('wss://test.com', connectionPool[0], mockWs);

            expect(wsStreams['processPendingSubscriptions']).toHaveBeenCalledWith(
                connectionPool[0]
            );
        });
    });

    describe('streamKey()', () => {
        it('should return the stream name when urlPath is not provided', () => {
            expect(wsStreams.streamKey('btcusdt@trade')).toBe('btcusdt@trade');
        });

        it('should prefix stream with urlPath when urlPath is provided', () => {
            expect(wsStreams.streamKey('btcusdt@trade', 'ws-api')).toBe('ws-api::btcusdt@trade');
        });

        it('should treat empty string urlPath as not provided', () => {
            expect(wsStreams.streamKey('btcusdt@trade', '')).toBe('btcusdt@trade');
        });

        it('should treat undefined urlPath as not provided', () => {
            expect(wsStreams.streamKey('btcusdt@trade', undefined)).toBe('btcusdt@trade');
        });

        it('should not sanitize or trim inputs (exact concatenation)', () => {
            expect(wsStreams.streamKey(' stream1 ', ' path ')).toBe(' path :: stream1 ');
        });
    });

    describe('connect()', () => {
        beforeEach(() => {
            jest.useFakeTimers();
        });

        it('should call connectPool once when urlPaths is empty', async () => {
            wsStreams = new WebsocketStreamsBase(
                { wsURL: 'wss://test.com', mode: 'pool', poolSize: 2 },
                connectionPool,
                []
            );

            const connectPoolSpy = jest
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                .spyOn(wsStreams as any, 'connectPool')
                .mockResolvedValue({});
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const prepareURLSpy = jest.spyOn(wsStreams as any, 'prepareURL');

            const p = wsStreams.connect(['stream1', 'stream2']);

            await Promise.resolve();
            await expect(p).resolves.toBeUndefined();

            expect(prepareURLSpy).toHaveBeenCalledWith(['stream1', 'stream2']);
            expect(connectPoolSpy).toHaveBeenCalledTimes(1);
            expect(connectPoolSpy).toHaveBeenCalledWith(
                expect.stringContaining('stream?streams=stream1/stream2')
            );
        });

        it('should connect once per urlPath in single mode (1 connection per path)', async () => {
            const pool: WebsocketConnection[] = [
                {
                    id: 'c1',
                    ws: createMockWebSocket(WebSocketClient.CLOSED),
                    closeInitiated: false,
                    reconnectionPending: false,
                    renewalPending: false,
                    pendingRequests: new Map(),
                    pendingSubscriptions: [],
                },
                {
                    id: 'c2',
                    ws: createMockWebSocket(WebSocketClient.CLOSED),
                    closeInitiated: false,
                    reconnectionPending: false,
                    renewalPending: false,
                    pendingRequests: new Map(),
                    pendingSubscriptions: [],
                },
            ];

            wsStreams = new WebsocketStreamsBase(
                { wsURL: 'wss://test.com', mode: 'single' },
                pool,
                ['path1', 'path2']
            );

            const connectPoolSpy = jest
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                .spyOn(wsStreams as any, 'connectPool')
                .mockResolvedValue({});
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const prepareURLSpy = jest.spyOn(wsStreams as any, 'prepareURL');

            const p = wsStreams.connect('stream1');
            await Promise.resolve();
            await expect(p).resolves.toBeUndefined();

            expect(prepareURLSpy).toHaveBeenCalledWith(['stream1'], 'path1');
            expect(prepareURLSpy).toHaveBeenCalledWith(['stream1'], 'path2');
            expect(connectPoolSpy).toHaveBeenCalledTimes(2);
            expect(wsStreams.connectionPool[0].urlPath).toBe('path1');
            expect(wsStreams.connectionPool[1].urlPath).toBe('path2');
        });

        it('should connect poolSize connections per urlPath in pool mode', async () => {
            const basePoolSize = 2;
            const urlPaths = ['path1', 'path2'];

            const pool: WebsocketConnection[] = Array.from(
                { length: basePoolSize * urlPaths.length },
                (_, i) => ({
                    id: `c${i + 1}`,
                    ws: createMockWebSocket(WebSocketClient.CLOSED),
                    closeInitiated: false,
                    reconnectionPending: false,
                    renewalPending: false,
                    pendingRequests: new Map(),
                    pendingSubscriptions: [],
                })
            );

            wsStreams = new WebsocketStreamsBase(
                { wsURL: 'wss://test.com', mode: 'pool', poolSize: basePoolSize },
                pool,
                urlPaths
            );

            const connectPoolSpy = jest
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                .spyOn(wsStreams as any, 'connectPool')
                .mockResolvedValue({});

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const prepareURLSpy = jest.spyOn(wsStreams as any, 'prepareURL');

            const p = wsStreams.connect(['stream1', 'stream2']);
            await Promise.resolve();
            await expect(p).resolves.toBeUndefined();

            expect(connectPoolSpy).toHaveBeenCalledTimes(urlPaths.length);

            const spotSubset = wsStreams.connectionPool.slice(0, 2);
            const futuresSubset = wsStreams.connectionPool.slice(2, 4);

            spotSubset.forEach((c) => expect(c.urlPath).toBe('path1'));
            futuresSubset.forEach((c) => expect(c.urlPath).toBe('path2'));

            expect(prepareURLSpy).toHaveBeenCalledWith(['stream1', 'stream2'], 'path1');
            expect(prepareURLSpy).toHaveBeenCalledWith(['stream1', 'stream2'], 'path2');
            expect(connectPoolSpy).toHaveBeenCalledWith(expect.any(String), spotSubset);
            expect(connectPoolSpy).toHaveBeenCalledWith(expect.any(String), futuresSubset);
        });

        it('should reject if any connectPool task fails', async () => {
            wsStreams = new WebsocketStreamsBase(
                { wsURL: 'wss://test.com', mode: 'pool', poolSize: 1 },
                connectionPool,
                ['path1', 'path2']
            );

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsStreams as any, 'connectPool')
                .mockResolvedValueOnce({})
                .mockRejectedValueOnce(new Error('Connection failed'));

            const p = wsStreams.connect('stream1');
            await Promise.resolve();

            await expect(p).rejects.toThrow('Connection failed');
        });

        it('should reject on timeout if connectPool never resolves', async () => {
            wsStreams = new WebsocketStreamsBase(
                { wsURL: 'wss://test.com', mode: 'pool', poolSize: 1 },
                connectionPool,
                []
            );

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            jest.spyOn(wsStreams as any, 'connectPool').mockImplementation(
                () => new Promise(() => {}) // never resolves
            );

            const p = wsStreams.connect('stream1');

            jest.advanceTimersByTime(10_000);
            await expect(p).rejects.toThrow('Websocket connection timed out');
        });
    });

    describe('disconnect()', () => {
        it('should clear the streamCallbackMap', async () => {
            wsStreams['streamCallbackMap'].set('stream1', new Set([jest.fn()]));
            wsStreams['streamCallbackMap'].set('stream2', new Set([jest.fn()]));

            expect(wsStreams['streamCallbackMap'].size).toBe(2);

            await wsStreams.disconnect();

            expect(wsStreams['streamCallbackMap'].size).toBe(0);
        });

        it('should clear the streamConnectionMap', async () => {
            wsStreams['streamConnectionMap'].set('stream1', connectionPool[0]);
            wsStreams['streamConnectionMap'].set('stream2', connectionPool[1]);

            expect(wsStreams['streamConnectionMap'].size).toBe(2);

            await wsStreams.disconnect();

            expect(wsStreams['streamConnectionMap'].size).toBe(0);
        });

        it('should call the parent class disconnect method', async () => {
            const superDisconnectSpy = jest.spyOn(WebsocketStreamsBase.prototype, 'disconnect');

            await wsStreams.disconnect();

            expect(superDisconnectSpy).toHaveBeenCalled();
        });

        it('should handle an already empty streamCallbackMap and streamConnectionMap gracefully', async () => {
            expect(wsStreams['streamCallbackMap'].size).toBe(0);
            expect(wsStreams['streamConnectionMap'].size).toBe(0);

            await expect(wsStreams.disconnect()).resolves.not.toThrow();
        });

        it('should not throw if disconnect is called multiple times', async () => {
            await wsStreams.disconnect();
            await expect(wsStreams.disconnect()).resolves.not.toThrow();
        });
    });

    describe('isSubscribed()', () => {
        it('should return true if the stream is subscribed without urlPath', () => {
            wsStreams['streamConnectionMap'].set('stream1', connectionPool[0]);

            expect(wsStreams.isSubscribed('stream1')).toBe(true);
        });

        it('should return true if the stream is subscribed with a urlPath-scoped key', () => {
            wsStreams['streamConnectionMap'].set('path1::stream1', connectionPool[0]);

            expect(wsStreams.isSubscribed('stream1')).toBe(true);
        });

        it('should return false if the stream is not subscribed (even if other scoped streams exist)', () => {
            wsStreams['streamConnectionMap'].set('path1::stream1', connectionPool[0]);
            wsStreams['streamConnectionMap'].set('path2::stream2', connectionPool[1]);

            expect(wsStreams.isSubscribed('streamX')).toBe(false);
        });

        it('should return false for empty or invalid stream names', () => {
            expect(wsStreams.isSubscribed('')).toBe(false);
            expect(wsStreams.isSubscribed(null as never)).toBe(false);
            expect(wsStreams.isSubscribed(undefined as never)).toBe(false);
        });
    });
});

describe('WebsocketStreamsBase (signed streams)', () => {
    let wsStreams: WebsocketStreamsBase;
    let mockLogger: jest.Mocked<Logger>;
    let connection: WebsocketConnection;
    let mockWs: jest.Mocked<WebSocketClient> & EventEmitter;
    const apiSecret = 'test-api-secret';

    beforeEach(() => {
        jest.restoreAllMocks();
        clearSignerCache();
        jest.useFakeTimers();

        mockLogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
            getInstance: jest.fn().mockReturnThis(),
        } as unknown as jest.Mocked<Logger>;

        (Logger.getInstance as jest.MockedFunction<typeof Logger.getInstance>).mockReturnValue(
            mockLogger
        );

        mockWs = createMockWebSocket(WebSocketClient.OPEN);
        (WebSocketClient as jest.MockedClass<typeof WebSocketClient>).mockImplementation(
            () => mockWs
        );

        connection = {
            id: 'signed-connection',
            ws: mockWs,
            closeInitiated: false,
            reconnectionPending: false,
            renewalPending: false,
            pendingRequests: new Map(),
            pendingSubscriptions: [],
        };

        wsStreams = new WebsocketStreamsBase(
            new ConfigurationWebsocketStreams({
                wsURL: 'wss://api.binance.com/sapi/wss',
                apiKey: 'test-api-key',
                apiSecret,
            }),
            [connection]
        );
        wsStreams.signedStreams = true;
    });

    afterEach(() => {
        jest.clearAllMocks();
        jest.clearAllTimers();
        jest.useRealTimers();
    });

    describe('prepareURL()', () => {
        it('should build a signed URL without the /stream suffix', () => {
            const url: string = wsStreams['prepareURL'](['ignored_stream']);
            const parsed = new URL(url);

            expect(`${parsed.origin}${parsed.pathname}`).toBe('wss://api.binance.com/sapi/wss');
            expect(parsed.searchParams.get('streams')).toBeNull();
            expect(parsed.searchParams.get('random')).toBeTruthy();
            expect(parsed.searchParams.get('recvWindow')).toBe('30000');
            expect(parsed.searchParams.get('timestamp')).toMatch(/^\d+$/);

            const query = `random=${parsed.searchParams.get('random')}&recvWindow=30000&timestamp=${parsed.searchParams.get('timestamp')}`;
            const expectedSignature = crypto
                .createHmac('sha256', apiSecret)
                .update(query)
                .digest('hex');
            expect(parsed.searchParams.get('signature')).toBe(expectedSignature);
        });

        it('should generate a fresh timestamp on every call', () => {
            const first = new URL(wsStreams['prepareURL']()).searchParams;
            jest.advanceTimersByTime(1000);
            const second = new URL(wsStreams['prepareURL']()).searchParams;
            expect(first.get('timestamp')).not.toBe(second.get('timestamp'));
        });
    });

    describe('createWebSocket()', () => {
        it('should send the X-MBX-APIKEY header on the handshake', () => {
            wsStreams['configuration'].userAgent = 'test-agent';
            wsStreams['createWebSocket']('wss://api.binance.com/sapi/wss');

            expect(WebSocketClient).toHaveBeenCalledWith(
                'wss://api.binance.com/sapi/wss',
                expect.objectContaining({
                    headers: { 'User-Agent': 'test-agent', 'X-MBX-APIKEY': 'test-api-key' },
                })
            );
        });

        it('should not send the X-MBX-APIKEY header for unsigned streams', () => {
            wsStreams.signedStreams = false;
            wsStreams['createWebSocket']('wss://test.com');

            const options = (WebSocketClient as unknown as jest.Mock).mock.calls[0][1] as {
                headers?: Record<string, string>;
            };
            expect(options.headers?.['X-MBX-APIKEY']).toBeUndefined();
        });
    });

    describe('connect()', () => {
        it('should reject when the API key is missing', async () => {
            wsStreams['configuration'].apiKey = undefined;
            await expect(wsStreams.connect()).rejects.toThrow(
                '\'apiKey\' is required for signed websocket streams.'
            );
        });

        it('should reject when neither apiSecret nor privateKey are provided', async () => {
            wsStreams['configuration'].apiSecret = undefined;
            await expect(wsStreams.connect()).rejects.toThrow(
                'Either \'apiSecret\' or \'privateKey\' must be provided for signed websocket streams.'
            );
        });
    });

    describe('subscribe() / unsubscribe()', () => {
        it('should send a single { command, value } SUBSCRIBE payload with |-joined streams', () => {
            wsStreams.subscribe(['com_announcement_en', 'web3_prediction_orderbook_data']);

            expect(mockWs.send).toHaveBeenCalledTimes(1);
            expect(JSONParse(mockWs.send.mock.calls[0][0] as string)).toEqual({
                command: 'SUBSCRIBE',
                value: 'com_announcement_en|web3_prediction_orderbook_data',
            });
        });

        it('should send a single |-joined UNSUBSCRIBE payload for multiple streams', () => {
            wsStreams.subscribe(['a_topic', 'b_topic']);
            mockWs.send.mockClear();

            wsStreams.unsubscribe(['a_topic', 'b_topic']);

            expect(mockWs.send).toHaveBeenCalledTimes(1);
            expect(JSONParse(mockWs.send.mock.calls[0][0] as string)).toEqual({
                command: 'UNSUBSCRIBE',
                value: 'a_topic|b_topic',
            });
        });

        it('should send a { command, value } UNSUBSCRIBE payload', () => {
            wsStreams.subscribe('com_announcement_en');
            mockWs.send.mockClear();

            wsStreams.unsubscribe('com_announcement_en');

            expect(mockWs.send).toHaveBeenCalledTimes(1);
            expect(JSONParse(mockWs.send.mock.calls[0][0] as string)).toEqual({
                command: 'UNSUBSCRIBE',
                value: 'com_announcement_en',
            });
        });
    });

    describe('onMessage()', () => {
        it('should route messages by topic and parse JSON-encoded string data', () => {
            const cb = jest.fn();
            wsStreams.streamCallbackMap.set('com_announcement_en', new Set([cb]));

            const data = { catalogId: 161, title: 'Notice of...' };
            const msg = JSON.stringify({
                type: 'DATA',
                topic: 'com_announcement_en',
                data: JSON.stringify(data),
            });

            wsStreams['onMessage'](msg, connection);

            expect(cb).toHaveBeenCalledWith(data);
        });

        it('should pass object data through unchanged', () => {
            const cb = jest.fn();
            wsStreams.streamCallbackMap.set('web3_prediction_orderbook_data', new Set([cb]));

            wsStreams['onMessage'](
                JSON.stringify({
                    type: 'DATA',
                    topic: 'web3_prediction_orderbook_data',
                    data: { marketId: 1 },
                }),
                connection
            );

            expect(cb).toHaveBeenCalledWith({ marketId: 1 });
        });

        it('should not invoke stream callbacks for COMMAND responses', () => {
            const cb = jest.fn();
            wsStreams.streamCallbackMap.set('com_announcement_en', new Set([cb]));

            wsStreams['onMessage'](
                JSON.stringify({
                    type: 'COMMAND',
                    data: 'SUCCESS',
                    subType: 'SUBSCRIBE',
                    code: '00000000',
                }),
                connection
            );

            expect(cb).not.toHaveBeenCalled();
            expect(mockLogger.warn).not.toHaveBeenCalled();
        });

        it('should warn on failed COMMAND responses', () => {
            wsStreams['onMessage'](
                JSON.stringify({ type: 'COMMAND', data: 'FAIL', subType: 'SUBSCRIBE' }),
                connection
            );

            expect(mockLogger.warn).toHaveBeenCalled();
        });
    });

    describe('onOpen()', () => {
        it('should re-subscribe every stream assigned to the connection', () => {
            wsStreams['streamConnectionMap'].set('com_announcement_en', connection);
            connection.pendingSubscriptions = ['web3_prediction_orderbook_data'];

            wsStreams['onOpen']('wss://api.binance.com/sapi/wss', connection, mockWs);

            expect(mockWs.send).toHaveBeenCalledTimes(1);
            const { value } = JSONParse(mockWs.send.mock.calls[0][0] as string) as {
                value: string;
            };
            expect(value.split('|').sort()).toEqual(
                ['com_announcement_en', 'web3_prediction_orderbook_data'].sort()
            );
            expect(connection.pendingSubscriptions).toEqual([]);
        });

        it('should send a PING frame every 30 seconds', () => {
            wsStreams['onOpen']('wss://api.binance.com/sapi/wss', connection, mockWs);

            expect(mockWs.ping).not.toHaveBeenCalled();
            jest.advanceTimersByTime(30000);
            expect(mockWs.ping).toHaveBeenCalledTimes(1);
            jest.advanceTimersByTime(30000);
            expect(mockWs.ping).toHaveBeenCalledTimes(2);
        });

        it('should not schedule PINGs for unsigned streams', () => {
            wsStreams.signedStreams = false;
            wsStreams['onOpen']('wss://test.com', connection, mockWs);

            jest.advanceTimersByTime(60000);
            expect(mockWs.ping).not.toHaveBeenCalled();
        });
    });
});
