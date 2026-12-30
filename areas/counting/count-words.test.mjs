import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countWords } from './count-words.mjs';

test('counts words across spaces and line breaks', () => {
  assert.equal(countWords('one two\nthree'), 3);
});

test('returns zero for empty and white-space-only text', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords(' \n\t '), 0);
});

test('ignores extra white space around and between words', () => {
  assert.equal(countWords('  one   two \n'), 2);
});

test('counts the parts of a hyphenated word separately', () => {
  assert.equal(countWords('well-known'), 2);
  assert.equal(countWords('state-of-the-art'), 4);
  assert.equal(countWords('2020-2026'), 2);
});

test('does not separate at a leading, trailing or doubled hyphen', () => {
  assert.equal(countWords('-lead'), 1);
  assert.equal(countWords('trail-'), 1);
  assert.equal(countWords('a--b'), 1);
});

test('does not separate at an en dash or em dash', () => {
  assert.equal(countWords('a\u2013b'), 1);
  assert.equal(countWords('a\u2014b'), 1);
});

test('counts a dash that stands alone as a word', () => {
  assert.equal(countWords('one - two'), 3);
});

test('separates words at a no-break space', () => {
  assert.equal(countWords('a\u00a0b'), 2);
});
