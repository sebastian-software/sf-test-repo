import assert from 'node:assert/strict';
import { test } from 'node:test';
import { softWrap } from './soft-wrap.mjs';

test('breaks between words, keeping a line of exactly the width', () => {
  assert.equal(softWrap('one two three', 7), 'one two\nthree');
});

test('leaves a longer word whole on a line of its own', () => {
  assert.equal(softWrap('a longword b', 4), 'a\nlongword\nb');
  assert.equal(softWrap('longword b', 4), 'longword\nb');
  assert.equal(softWrap('a longword', 4), 'a\nlongword');
});

test('throws a RangeError for an invalid width, also for an empty text', () => {
  for (const width of [0, -1, 1.5]) {
    assert.throws(() => softWrap('a', width), RangeError);
    assert.throws(() => softWrap('', width), RangeError);
  }
});

test('returns an empty string for a text without words', () => {
  assert.equal(softWrap('', 4), '');
  assert.equal(softWrap(' \n ', 4), '');
});

test('normalizes runs of whitespace and drops it at both ends', () => {
  assert.equal(softWrap('  one \n\t two ', 7), 'one two');
  assert.equal(softWrap('one  two\nthree four', 10), 'one two\nthree four');
});

test('counts characters by code point', () => {
  assert.equal(softWrap('😀 😀', 3), '😀 😀');
});
