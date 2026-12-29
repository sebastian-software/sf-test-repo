import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countWords } from './index.mjs';

test('counts whitespace-separated words', () => {
  assert.equal(countWords('one two\nthree'), 3);
  assert.equal(countWords(''), 0);
  assert.equal(countWords(' \t\n\u00a0'), 0);
  assert.equal(countWords('  one   two  '), 2);
  assert.equal(countWords('one\ttwo\u00a0three'), 3);
  assert.equal(countWords('one,two'), 1);
  assert.equal(countWords('a\uFEFFb'), 2);
});
