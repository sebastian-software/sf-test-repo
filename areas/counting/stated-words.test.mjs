import assert from 'node:assert/strict';
import { test } from 'node:test';
import { statedWords } from './stated-words.mjs';

const textWith = (words) => 'word '.repeat(words);

test('states the exact number for a short text', () => {
  assert.equal(statedWords('one two\nthree'), 3);
});

test('returns 0 for a text without words', () => {
  assert.equal(statedWords(''), 0);
  assert.equal(statedWords(' \n\t'), 0);
});

test('states the exact number just below 1,000 words', () => {
  assert.equal(statedWords(textWith(999)), 999);
});

test('rounds down to full hundreds from 1,000 words on', () => {
  assert.equal(statedWords(textWith(1000)), 1000);
  assert.equal(statedWords(textWith(1099)), 1000);
  assert.equal(statedWords(textWith(1100)), 1100);
  assert.equal(statedWords(textWith(1250)), 1200);
});
