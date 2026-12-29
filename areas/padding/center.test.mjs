import assert from 'node:assert/strict';
import { test } from 'node:test';
import { center } from './index.mjs';

test('centers a line with even or odd padding', () => {
  assert.equal(center('ab', 4), ' ab ');
  assert.equal(center('ab', 5), ' ab  ');
});

test('preserves lines at or above the width', () => {
  assert.equal(center('ab', 2), 'ab');
  assert.equal(center('abcd', 2), 'abcd');
  assert.equal(center('', 0), '');
});

test('counts Unicode code points', () => {
  assert.equal(center('😀', 3), ' 😀 ');
});

test('rejects invalid widths', () => {
  assert.throws(() => center('a', -1), RangeError);
  assert.throws(() => center('a', 1.5), RangeError);
});
