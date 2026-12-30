import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readingTime } from './reading-time.mjs';

test('states one minute for a text with content', () => {
  assert.equal(readingTime(''), 0);
  assert.equal(readingTime('one two three'), 1);
});
