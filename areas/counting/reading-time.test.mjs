import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readingTime } from './reading-time.mjs';

const textOfWords = (count) => Array(count).fill('word').join(' ');

test('returns zero for empty and white-space-only text', () => {
  assert.equal(readingTime(''), 0);
  assert.equal(readingTime(' \n\t '), 0);
});

test('returns one minute for 1 to 250 words', () => {
  assert.equal(readingTime(textOfWords(1)), 1);
  assert.equal(readingTime(textOfWords(250)), 1);
});

test('rounds up to the next minute at 251 words', () => {
  assert.equal(readingTime(textOfWords(251)), 2);
});

test('returns two minutes for 450 words and three for 750 words', () => {
  assert.equal(readingTime(textOfWords(450)), 2);
  assert.equal(readingTime(textOfWords(750)), 3);
});
