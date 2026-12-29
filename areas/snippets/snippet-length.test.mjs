import assert from 'node:assert/strict';
import { test } from 'node:test';
import { snippetLength } from './index.mjs';

test('counts words across lines', () => {
  assert.equal(snippetLength('one two\nthree'), 3);
});

test('returns zero for empty and whitespace-only text', () => {
  assert.equal(snippetLength(''), 0);
  assert.equal(snippetLength(' \t\r\n'), 0);
});

test('handles repeated and surrounding whitespace', () => {
  assert.equal(snippetLength('  one\t\ttwo\r\nthree  '), 3);
});

test('counts Markdown markers and splits on nonbreaking spaces', () => {
  assert.equal(snippetLength('# Heading\none\u00A0two'), 4);
});
