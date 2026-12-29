import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dashWords } from './index.mjs';

test('joins lowercased words with single hyphens', () => {
  assert.equal(dashWords('Hello, big World!'), 'hello-big-world');
});

test('returns an empty string when there are no letters or decimal digits', () => {
  assert.equal(dashWords(''), '');
  assert.equal(dashWords(' —__!\t'), '');
});

test('keeps Unicode letters and decimal digits in each run', () => {
  assert.equal(dashWords('—ÉTÉ__٢!'), 'été-٢');
  assert.equal(dashWords('A٢²B'), 'a٢-b');
});

test('finds runs before lowercasing and without Unicode normalization', () => {
  assert.equal(dashWords('İ'), 'i\u0307');
  assert.equal(dashWords('A\u0301B'), 'a-b');
});
