/* eslint-disable @typescript-eslint/no-require-imports -- Runs with ts-node's CommonJS require hook. */
const assert = require('assert/strict');
const http = require('http');
const process = require('process');
const { setTimeout: sleep } = require('timers/promises');
const { WebSocketServer } = require('ws');
const { WebsocketStreamsBase } = require('../../src');

// No process-level exception or rejection handlers: an unhandled socket error must exit nonzero.

async function until(condition) {
    const deadline = Date.now() + 5000;
    while (!condition()) {
        assert.ok(Date.now() < deadline, 'The fixture did not reach the expected socket state.');
        await sleep(10);
    }
}

async function main() {
    const accepting = new WebSocketServer({ noServer: true });
    const paths = new Map();
    const server = http.createServer();
    let hangPublic = false;
    let handshaking = false;
    server.on('upgrade', (request, socket, head) => {
        if (hangPublic && request.url.startsWith('/public/')) {
            handshaking = true;
            socket.resume();
            socket.on('end', () => socket.destroy());
            return;
        }
        accepting.handleUpgrade(request, socket, head, (ws) => {
            paths.set(ws, request.url);
            ws.on('close', () => paths.delete(ws));
        });
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

    const connection = new WebsocketStreamsBase(
        { wsURL: `ws://127.0.0.1:${server.address().port}`, reconnectDelay: 10 },
        [],
        ['market', 'public']
    );
    for (const method of ['info', 'warn', 'error', 'debug']) connection.logger[method] = () => {};
    await connection.connect();
    assert.equal(paths.size, 2);

    // Ordinary errors on active connections must still reach application listeners.
    const activeError = new Error('An active socket error');
    let reportedError;
    connection.on('error', (error) => {
        reportedError = error;
    });
    connection.connectionPool[0].ws.emit('error', activeError);
    assert.equal(reportedError, activeError);

    hangPublic = true;
    for (const [ws, path] of paths) if (path.startsWith('/public/')) ws.terminate();
    await until(() => handshaking);
    await connection.disconnect();

    // Observe the sockets instead of assuming disconnect() awaits every part of shutdown.
    await until(() => paths.size === 0);
    await sleep(50);
    assert.equal(accepting.clients.size, 0);
    for (const { ws } of connection.connectionPool) {
        assert.equal(connection.connectionTimers.has(ws), false);
        assert.equal(ws.listenerCount('error'), 0);
        assert.equal(ws.listenerCount('close'), 0);
    }
    await new Promise((resolve) => server.close(resolve));
    await new Promise((resolve) => accepting.close(resolve));
    console.log('All sockets closed; the process can exit.');
}

main().catch((error) => {
    process.stderr.write(`${error.stack || error}\n`);
    process.exit(1);
});
