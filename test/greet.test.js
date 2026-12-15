import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const greetPath = path.join(import.meta.dirname, '..', 'greet.js');

// Starts greet with the Node.js binary running the tests, as a developer would from the shell.
// The timeout and the error check report a hang or a spawn failure clearly.
function runGreet(...args) {
  const result = spawnSync(process.execPath, [greetPath, ...args], {
    encoding: 'utf8',
    timeout: 10000,
  });
  assert.ifError(result.error);
  return result;
}

test('node greet.js Ada prints the greeting for Ada', () => {
  const result = runGreet('Ada');

  assert.equal(result.stdout, 'Hello, Ada!\n');
  assert.equal(result.stderr, '');
  assert.equal(result.status, 0);
});

test('node greet.js " Ada Lovelace " prints the name unchanged', () => {
  const result = runGreet(' Ada Lovelace ');

  assert.equal(result.stdout, 'Hello,  Ada Lovelace !\n');
  assert.equal(result.stderr, '');
  assert.equal(result.status, 0);
});
