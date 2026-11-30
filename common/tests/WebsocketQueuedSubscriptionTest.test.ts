import { execFile } from 'child_process';
import path from 'path';
import { promisify } from 'util';
import { describe, expect, it } from '@jest/globals';

const run = promisify(execFile);

describe('Unsigned subscriptions queued while disconnected', () => {
    it.each(['deliver', 'disconnect', 'unsubscribe'])(
        'handles %s from the reconnect open event without an uncaught error or remaining handles',
        async (mode) => {
            // A real child process cannot inherit Jest's exception handlers and mask a crash.
            const result = await run(
                process.execPath,
                [
                    '--require',
                    require.resolve('ts-node/register/transpile-only'),
                    path.join(__dirname, 'fixtures', 'queued-subscription.cjs'),
                    mode,
                ],
                { cwd: path.join(__dirname, '..'), timeout: 10000 }
            );

            expect(result.stderr).toBe('');
            expect(result.stdout.trim()).toBe(`Queued subscription ${mode} completed.`);
        },
        15000
    );
});
