/* eslint-disable @typescript-eslint/no-require-imports -- Runs with ts-node's CommonJS require hook. */
const assert = require('assert/strict');
const http = require('http');
const process = require('process');
const { setTimeout: sleep } = require('timers/promises');
const { WebSocketServer } = require('ws');
const { WebsocketStreamsBase } = require('../../src');

// No process-level exception or rejection handlers: the socket-open failure must exit nonzero.
const STREAM = 'ethusdc@kline_1m';
const mode = process.argv[2];

async function until(condition) {
    const deadline = Date.now() + 5000;
    while (!condition()) {
        assert.ok(Date.now() < deadline, 'The queued subscription fixture did not finish.');
        await sleep(10);
    }
}

async function main() {
    const server = http.createServer();
    const accepting = new WebSocketServer({ noServer: true });
    let subscriptions = 0;
    let unsubscriptions = 0;
    server.on('upgrade', (request, socket, head) => {
        accepting.handleUpgrade(request, socket, head, (ws) => {
            ws.on('message', (data) => {
                const { method, params } = JSON.parse(data.toString());
                if (!params.includes(STREAM)) return;
                if (method === 'SUBSCRIBE') {
                    subscriptions++;
                    // Delivery requires the queued payload, not just a stream in the URL.
                    ws.send(JSON.stringify({ stream: STREAM, data: { e: 'kline' } }));
                } else if (method === 'UNSUBSCRIBE') {
                    unsubscriptions++;
                }
            });
        });
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

    const connection = new WebsocketStreamsBase(
        { wsURL: `ws://127.0.0.1:${server.address().port}`, reconnectDelay: 20 },
        [],
        ['market']
    );
    for (const method of ['info', 'warn', 'error', 'debug']) connection.logger[method] = () => {};
    let queued = false;
    let reopened = false;
    let delivered = false;
    connection.on('close', () => {
        if (!queued) {
            queued = true;
            connection.subscribe(STREAM, 1, 'market');
        }
    });
    connection.on('open', () => {
        if (!queued) return;
        reopened = true;
        if (mode === 'disconnect') connection.disconnect();
        else if (mode === 'unsubscribe') connection.unsubscribe(STREAM, 2, 'market');
    });
    connection.on('message', (text) => {
        if (JSON.parse(text).stream === STREAM) delivered = true;
    });

    await connection.connect();
    assert.equal(accepting.clients.size, 1);
    accepting.clients.forEach((ws) => ws.terminate());

    if (mode === 'deliver') {
        await until(() => delivered);
        assert.equal(subscriptions, 1);
        assert.equal(connection.isConnected(), true);
    } else {
        await until(() => reopened);
        await sleep(100);
        assert.equal(subscriptions, 0);
        assert.equal(delivered, false);
        if (mode === 'unsubscribe') assert.equal(unsubscriptions, 1);
    }

    await connection.disconnect();
    await until(() => accepting.clients.size === 0);
    await new Promise((resolve) => server.close(resolve));
    await new Promise((resolve) => accepting.close(resolve));
    console.log(`Queued subscription ${mode} completed.`);
}

main().catch((error) => {
    process.stderr.write(`${error.stack || error}\n`);
    process.exit(1);
});
