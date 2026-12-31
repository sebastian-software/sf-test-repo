import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countWords } from './count-words.mjs';

test('counts words separated by spaces and line breaks', () => {
  assert.equal(countWords('one two\nthree'), 3);
});

test('returns 0 for a text without words', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords(' \n\t'), 0);
});

test('adds no word for surrounding or repeated white space', () => {
  assert.equal(countWords('  one   two '), 2);
});

test('does not separate words at hyphens', () => {
  assert.equal(countWords('well-known'), 1);
  assert.equal(countWords('a - b'), 3);
});
