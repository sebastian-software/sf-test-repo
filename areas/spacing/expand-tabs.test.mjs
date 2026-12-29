import assert from 'node:assert/strict';
import { test } from 'node:test';
import { expandTabs } from './index.mjs';

test('expands tabs to the next stop, including consecutive and aligned tabs', () => {
  assert.equal(expandTabs('a\tb', 4), 'a   b');
  assert.equal(expandTabs('abcd\tb', 4), 'abcd    b');
  assert.equal(expandTabs('a\t\tb\tc', 4), 'a       b   c');
  assert.equal(expandTabs('\ttext', 1), ' text');
});

test('normalizes line separators and resets the column on each line', () => {
  assert.equal(expandTabs('abc\r\n\tb\n\nq\t\r\n', 4), 'abc\n    b\n\nq   \n');
  assert.equal(expandTabs('', 4), '');
  assert.equal(expandTabs('a\r\nb', 4), 'a\nb');
});

test('retains lone carriage returns as content', () => {
  assert.equal(expandTabs('a\r\tb', 4), 'a\r  b');
  assert.equal(expandTabs('\t\r\r\nb', 4), '    \r\nb');
});

test('counts Unicode code points as columns', () => {
  assert.equal(expandTabs('😀\tb', 4), '😀   b');
});

test('rejects invalid widths even when the input is empty or has no tabs', () => {
  for (const width of [0, -1, 1.5, NaN, Infinity, '4', undefined]) {
    assert.throws(() => expandTabs('', width), RangeError);
    assert.throws(() => expandTabs('abc', width), RangeError);
  }
  assert.throws(() => expandTabs('abc'), RangeError);
});

test('accepts a positive integer outside the safe range subject to string limits', () => {
  assert.equal(expandTabs('a\r\nb', 2 ** 53), 'a\nb');
  assert.throws(() => expandTabs('\t', 2 ** 53), RangeError);
});
