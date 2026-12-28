import assert from 'node:assert/strict';
import { test } from 'node:test';
import { splitWords } from './split-words.mjs';

test('returns the words in order and keeps their case', () => {
  assert.deepEqual(splitWords('hello, big World 2'), ['hello', 'big', 'World', '2']);
});

test('returns an empty array for a text without words', () => {
  assert.deepEqual(splitWords(''), []);
  assert.deepEqual(splitWords(' ,-'), []);
});

test('counts digits and letters outside ASCII as part of a word', () => {
  assert.deepEqual(splitWords('abc1def'), ['abc1def']);
  assert.deepEqual(splitWords('Größe ändern'), ['Größe', 'ändern']);
});

test('separates words at underscores, apostrophes and hyphens', () => {
  assert.deepEqual(splitWords("snake_case don't"), ['snake', 'case', 'don', 't']);
  assert.deepEqual(splitWords(' -well-known '), ['well', 'known']);
});
