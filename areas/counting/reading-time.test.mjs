import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readingTime } from './reading-time.mjs';

const textOfWords = (count) => Array(count).fill('word').join(' ');

test('returns zero for empty and white-space-only text', () => {
  assert.equal(readingTime(''), 0);
  assert.equal(readingTime(' \n\t '), 0);
});

test('returns one minute for 1 to 200 words', () => {
  assert.equal(readingTime(textOfWords(1)), 1);
  assert.equal(readingTime(textOfWords(200)), 1);
});

test('rounds up to the next minute at 201 words', () => {
  assert.equal(readingTime(textOfWords(201)), 2);
});

test('returns three minutes for 450 and 600 words', () => {
  assert.equal(readingTime(textOfWords(450)), 3);
  assert.equal(readingTime(textOfWords(600)), 3);
});
