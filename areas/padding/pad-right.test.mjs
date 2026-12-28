import assert from 'node:assert/strict';
import { test } from 'node:test';
import { padRight } from './pad-right.mjs';

test('fills up to the width', () => {
  assert.equal(padRight('ab', 4), 'ab  ');
  assert.equal(padRight('abcd', 2), 'abcd');
  assert.throws(() => padRight('a', -1), RangeError);
});
