import assert from 'node:assert/strict';
import { test } from 'node:test';
import { shorten } from './index.mjs';

test('shortens a line to the requested width', () => {
  assert.equal(shorten('abcdef', 4), 'abcd');
  assert.equal(shorten('abcd', 4), 'abcd');
  assert.equal(shorten('abc', 4), 'abc');
  assert.equal(shorten('', 4), '');
});

test('counts supplementary characters as single code points', () => {
  assert.equal(shorten('a😀b', 2), 'a😀');
});

test('requires a positive integer width even for an empty line', () => {
  for (const width of [0, -1, 1.5, '4']) {
    assert.throws(() => shorten('abc', width), RangeError);
  }
  assert.throws(() => shorten('', 0), RangeError);
});
