import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countWords } from './index.mjs';

test('counts words in text', () => {
  assert.equal(countWords('one two\nthree'), 3);
  assert.equal(countWords('one'), 1);
});

test('returns zero for empty and whitespace-only text', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords(' \t\n'), 0);
});

test('uses JavaScript whitespace to separate words', () => {
  assert.equal(countWords('  one\t\ttwo\r\nthree\u00a0'), 3);
  assert.equal(countWords('one\u00a0two'), 2);
});

test('counts punctuation as part of a word', () => {
  assert.equal(countWords('well-known,word !'), 2);
});
