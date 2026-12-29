import assert from 'node:assert/strict';
import { test } from 'node:test';
import { interleave } from './index.mjs';

test('alternates characters and appends the remainder in order', () => {
  assert.equal(interleave('ace', 'bd'), 'abcde');
  assert.equal(interleave('ac', 'bd'), 'abcd');
  assert.equal(interleave('ac', 'bde'), 'abcde');
});

test('handles empty inputs', () => {
  assert.equal(interleave('', 'abc'), 'abc');
  assert.equal(interleave('abc', ''), 'abc');
  assert.equal(interleave('', ''), '');
});

test('preserves duplicate characters and whitespace', () => {
  assert.equal(interleave('a a', ' bb'), 'a  bab');
});

test('alternates code points', () => {
  assert.equal(interleave('😀a', 'bc'), '😀bac');
  assert.equal(interleave('ab', '😀'), 'a😀b');
  assert.equal(interleave('a\u0301', 'bc'), 'ab\u0301c');
});

test('returns the same result for repeated calls', () => {
  assert.equal(interleave('ace', 'bd'), interleave('ace', 'bd'));
});
