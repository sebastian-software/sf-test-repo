import assert from 'node:assert/strict';
import { test } from 'node:test';
import { snippetLength } from './index.mjs';

test('counts words separated by spaces and newlines', () => {
  assert.equal(snippetLength('one two\nthree'), 3);
});

test('returns zero for empty and whitespace-only text', () => {
  assert.equal(snippetLength(''), 0);
  assert.equal(snippetLength(' \t\r\n\u00A0 '), 0);
});

test('handles repeated whitespace and punctuation attached to words', () => {
  assert.equal(snippetLength('  one,\t  two\r\nthree!  '), 3);
});

test('counts standalone Markdown and punctuation marks separated by whitespace', () => {
  assert.equal(snippetLength('#\u00A0hello —'), 3);
});
