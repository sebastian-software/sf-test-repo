import assert from 'node:assert/strict';
import { test } from 'node:test';
import { camelCase } from './camel-case.mjs';

test('joins the words in camel case', () => {
  assert.equal(camelCase('Hello big world'), 'helloBigWorld');
});

test('returns an empty string for a text without words', () => {
  assert.equal(camelCase(''), '');
  assert.equal(camelCase(' ,-'), '');
});

test('ignores the case of the input', () => {
  assert.equal(camelCase('HELLO big WORLD'), 'helloBigWorld');
  assert.equal(camelCase('fooBar baz'), 'foobarBaz');
});

test('handles digits and letters outside ASCII', () => {
  assert.equal(camelCase('hello 2 worlds'), 'hello2Worlds');
  assert.equal(camelCase('größe ÄNDERN'), 'größeÄndern');
});

test('starts a new word at apostrophes and hyphens', () => {
  assert.equal(camelCase("well-known don't"), 'wellKnownDonT');
});
