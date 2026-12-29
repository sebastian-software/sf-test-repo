import assert from 'node:assert/strict';
import { test } from 'node:test';
import { snippetSlug } from './index.mjs';

test('creates a lowercase slug from a title', () => {
  assert.equal(snippetSlug('Hello, big World!'), 'hello-big-world');
});

test('returns an empty slug when a title has no letters or digits', () => {
  assert.equal(snippetSlug(''), '');
  assert.equal(snippetSlug(' -- / ! '), '');
});

test('normalizes equivalent accented titles and collapses separators', () => {
  assert.equal(snippetSlug('--CAFÉ  /  42--'), 'café-42');
  assert.equal(snippetSlug('--CAFE\u0301  /  42--'), 'café-42');
});

test('separates remaining combining marks and preserves Unicode decimal digits', () => {
  assert.equal(snippetSlug('हिन्दी ٤٢'), 'ह-न-द-٤٢');
});

test('treats non-decimal numbers as separators', () => {
  assert.equal(snippetSlug('Room²٤٢'), 'room-٤٢');
});
