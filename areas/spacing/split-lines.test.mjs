import assert from 'node:assert/strict';
import { test } from 'node:test';
import { splitLines } from './index.mjs';

test('splits LF and CRLF while preserving empty lines and other characters', () => {
  assert.deepEqual(splitLines('a\r\nb\nc'), ['a', 'b', 'c']);
  assert.deepEqual(splitLines(''), ['']);
  assert.deepEqual(splitLines('a\rb'), ['a\rb']);
  assert.deepEqual(splitLines('a\rb\r\r\nc'), ['a\rb\r', 'c']);
  assert.deepEqual(splitLines('\na\r\n\nb\n'), ['', 'a', '', 'b', '']);
  assert.deepEqual(splitLines(' a\t\u2028b \r\n\tc '), [' a\t\u2028b ', '\tc ']);
});
