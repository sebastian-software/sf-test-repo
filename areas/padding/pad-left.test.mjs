import assert from 'node:assert/strict';
import { test } from 'node:test';
import { padLeft } from './pad-left.mjs';

test('prepends spaces up to the width', () => {
  assert.equal(padLeft('7', 3), '  7');
  assert.equal(padLeft('', 2), '  ');
});

test('leaves a line that already has the width or is longer', () => {
  assert.equal(padLeft('ab', 2), 'ab');
  assert.equal(padLeft('abcd', 2), 'abcd');
  assert.equal(padLeft('', 0), '');
});

test('counts a character outside the Basic Multilingual Plane as one', () => {
  assert.equal(padLeft('😀', 3), '  😀');
});

test('rejects an invalid width, even when no spaces would be needed', () => {
  for (const width of [-1, 1.5, '3']) {
    assert.throws(() => padLeft('a', width), RangeError);
    assert.throws(() => padLeft('abcd', width), RangeError);
  }
});
