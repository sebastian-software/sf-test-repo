import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kebabCase } from './kebab-case.mjs';

test('joins the words with one hyphen in lower case', () => {
  assert.equal(kebabCase('My first  Label'), 'my-first-label');
});

test('returns empty text for empty text and for white space only', () => {
  assert.equal(kebabCase(''), '');
  assert.equal(kebabCase(' \t '), '');
});

test('adds no hyphen for white space at both ends and one for a mixed run', () => {
  assert.equal(kebabCase('  One\n\tTwo '), 'one-two');
});

test('separates words by white space only and keeps other characters', () => {
  assert.equal(kebabCase('v1.2 Foo_Bar well-known'), 'v1.2-foo_bar-well-known');
});
