import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const script = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  'bin',
  'greet.js',
);

function runGreet(args) {
  return spawnSync(process.execPath, [script, ...args], {
    encoding: 'utf8',
    timeout: 10_000,
  });
}

const cases = [
  ['prints a greeting for the world without arguments', [], 'Hello, World!\n'],
  ['prints a greeting for a name', ['Ada'], 'Hello, Ada!\n'],
  ['trims whitespace around the name', ['  Ada  '], 'Hello, Ada!\n'],
  ['greets the world for an empty argument', [''], 'Hello, World!\n'],
  ['greets the world for a whitespace-only argument', ['   '], 'Hello, World!\n'],
  ['uses only the first of several arguments', ['Ada', 'Lovelace'], 'Hello, Ada!\n'],
  ['keeps a name with a space given as one argument', ['Ada Lovelace'], 'Hello, Ada Lovelace!\n'],
  ['treats --help as a name', ['--help'], 'Hello, --help!\n'],
];

for (const [title, args, expected] of cases) {
  test(title, () => {
    const result = runGreet(args);

    // A hang or timeout surfaces here as an error or a termination signal.
    assert.equal(result.error, undefined);
    assert.equal(result.signal, null);
    assert.equal(result.stdout, expected);
    assert.equal(result.stderr, '');
    assert.equal(result.status, 0);
  });
}
