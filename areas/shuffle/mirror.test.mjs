import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mirror } from './mirror.mjs';

test('returns the characters in reverse order', () => {
  assert.equal(mirror('abc'), 'cba');
  assert.equal(mirror(''), '');
  assert.equal(mirror('a😀b'), 'b😀a');
});
