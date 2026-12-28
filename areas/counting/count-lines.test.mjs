import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countLines } from './count-lines.mjs';

test('counts lines', () => {
  assert.equal(countLines(''), 0);
  assert.equal(countLines('a\nb\n'), 2);
});
