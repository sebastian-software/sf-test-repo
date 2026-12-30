import assert from 'node:assert/strict';
import { test } from 'node:test';
import { indentLines } from './index.mjs';

test('indents non-empty lines and keeps blank lines empty', () => {
  assert.equal(indentLines('a\n\nb', 2), '  a\n\n  b');
  assert.equal(indentLines('\na\n', 2), '\n  a\n');
});

test('preserves mixed line endings and a trailing CRLF', () => {
  assert.equal(indentLines('a\n\r\nb\r\n', 2), '  a\n\r\n  b\r\n');
});

test('indents whitespace-only lines and preserves existing indentation', () => {
  assert.equal(indentLines(' \t\r\n\tb', 2), '   \t\r\n  \tb');
});

test('preserves empty input and leaves text unchanged at zero count', () => {
  assert.equal(indentLines('', 2), '');
  assert.equal(indentLines(' a\n\r\nb\r\n', 0), ' a\n\r\nb\r\n');
});

test('preserves delimiter-only input even at a large count', () => {
  assert.equal(indentLines('\n\r\n', Number.MAX_SAFE_INTEGER), '\n\r\n');
});

test('rejects invalid counts even for empty input', () => {
  assert.throws(() => indentLines('a', -1), RangeError);
  assert.throws(() => indentLines('', -1), RangeError);
  assert.throws(() => indentLines('a', 1.5), RangeError);
  assert.throws(() => indentLines('', 1.5), RangeError);
  assert.throws(() => indentLines('a', '2'), RangeError);
});
