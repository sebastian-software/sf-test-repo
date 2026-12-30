import assert from 'node:assert/strict';
import { test } from 'node:test';
import { trimEnds } from './index.mjs';

test('removes trailing spaces and tabs from each line', () => {
  assert.equal(trimEnds('a  \nb\t'), 'a\nb');
  assert.equal(trimEnds(''), '');
  assert.equal(trimEnds(' \t'), '');
});

test('preserves leading and interior whitespace and other characters', () => {
  assert.equal(trimEnds(' \ta  \tb \t\n\t😀 \u00a0 \t'), ' \ta  \tb\n\t😀 \u00a0');
  assert.equal(trimEnds('a\u00a0\n😀\t'), 'a\u00a0\n😀');
});

test('preserves line endings and treats a bare carriage return as content', () => {
  assert.equal(trimEnds('a \t\r\n \t\nb\t\n'), 'a\r\n\nb\n');
  assert.equal(trimEnds('a  \r \n'), 'a  \r\n');
  assert.equal(trimEnds('\r\n\n'), '\r\n\n');
  assert.equal(trimEnds('a \rb\t'), 'a \rb');
});
