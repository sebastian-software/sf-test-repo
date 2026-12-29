import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countBlankLines } from './index.mjs';

test('counts empty lines and lines containing only spaces and tabs', () => {
  assert.equal(countBlankLines('a\n\n \t\nb\n'), 2);
  assert.equal(countBlankLines(' \t'), 1);
});

test('counts LF-terminated lines without adding a trailing line', () => {
  assert.equal(countBlankLines(''), 0);
  assert.equal(countBlankLines('\n'), 1);
  assert.equal(countBlankLines('\n\n'), 2);
  assert.equal(countBlankLines('a\n'), 0);
});

test('excludes lines containing characters other than spaces and tabs', () => {
  assert.equal(countBlankLines('\r'), 0);
  assert.equal(countBlankLines('\u00a0'), 0);
  assert.equal(countBlankLines(' \tcontent\n \t\r\n'), 0);
});
