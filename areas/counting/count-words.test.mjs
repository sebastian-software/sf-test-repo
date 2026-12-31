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

test('separates words at hyphens inside a word', () => {
  assert.equal(countWords('well-known'), 2);
  assert.equal(countWords('mother-in-law'), 3);
});

test('adds no word for leading, trailing or repeated hyphens', () => {
  assert.equal(countWords('-a'), 1);
  assert.equal(countWords('a-'), 1);
  assert.equal(countWords('a--b'), 2);
});

test('counts hyphens between white space as one word', () => {
  assert.equal(countWords('-'), 1);
  assert.equal(countWords('a - b'), 3);
  assert.equal(countWords('a -- b'), 3);
});

test('does not separate words at dashes', () => {
  assert.equal(countWords('one\u2013two'), 1);
});
