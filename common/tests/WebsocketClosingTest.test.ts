import { execFile } from 'child_process';
import path from 'path';
import { promisify } from 'util';
import { describe, expect, it } from '@jest/globals';

const run = promisify(execFile);

describe('Closing a Websocket that is still connecting', () => {
    it('closes every socket without an uncaught error or remaining process handles', async () => {
        // A separate process cannot inherit Jest's uncaughtException handlers and mask a crash.
        const result = await run(
            process.execPath,
            [
                '--require',
                require.resolve('ts-node/register/transpile-only'),
                path.join(__dirname, 'fixtures', 'close-connecting-socket.cjs'),
            ],
            { cwd: path.join(__dirname, '..'), timeout: 10000 }
        );

        expect(result.stderr).toBe('');
        expect(result.stdout.trim()).toBe('All sockets closed; the process can exit.');
    }, 15000);
});
