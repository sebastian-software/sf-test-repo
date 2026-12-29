import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kebabCase } from './index.mjs';

test('joins the lower-case words with single hyphens', () => {
  assert.equal(kebabCase('Hello, big World!'), 'hello-big-world');
  assert.equal(kebabCase('  a  b '), 'a-b');
  assert.equal(kebabCase('Top 10 tips'), 'top-10-tips');
});

test('returns an empty string for a text without letters or digits', () => {
  assert.equal(kebabCase(''), '');
  assert.equal(kebabCase('   '), '');
  assert.equal(kebabCase('--- !?'), '');
  assert.equal(kebabCase('\u0308'), '');
});

test('keeps letters of every script with their combining marks', () => {
  assert.equal(kebabCase('Äpfel & Birnen'), 'äpfel-birnen');
  assert.equal(kebabCase('Привет, мир'), 'привет-мир');
  assert.equal(kebabCase('A\u0308pfel'), 'a\u0308pfel');
});

test('splits at an apostrophe but not at an upper-case letter', () => {
  assert.equal(kebabCase("What's new"), 'what-s-new');
  assert.equal(kebabCase('helloWorld'), 'helloworld');
});
