import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rotate } from './rotate.mjs';

test('moves characters to the end', () => {
  assert.equal(rotate('abcd', 1), 'bcda');
  assert.equal(rotate('abcd', 5), 'bcda');
  assert.equal(rotate('', 3), '');
});
