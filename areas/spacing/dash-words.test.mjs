import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dashWords } from './index.mjs';

test('turns a title into a hyphen-separated segment', () => {
  assert.equal(dashWords('Hello, big World!'), 'hello-big-world');
});

test('returns an empty string for punctuation-only input', () => {
  assert.equal(dashWords('?!...'), '');
});

test('handles repeated separators, Unicode letters and decimal digits', () => {
  assert.equal(dashWords(' -- ÉTÉ__\t٢... '), 'été-٢');
});
