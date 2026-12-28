import assert from 'node:assert/strict';
import { test } from 'node:test';
import { collapse } from './collapse.mjs';

test('collapses whitespace', () => {
  assert.equal(collapse('  a \n\t b '), 'a b');
  assert.equal(collapse(''), '');
});
