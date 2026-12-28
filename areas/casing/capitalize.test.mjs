import assert from 'node:assert/strict';
import { test } from 'node:test';
import { capitalize } from './capitalize.mjs';

test('upper-cases the first character only', () => {
  assert.equal(capitalize('hello World'), 'Hello World');
  assert.equal(capitalize(''), '');
});
