import assert from 'node:assert/strict';
import { test } from 'node:test';
import { trimLines } from './index.mjs';

test('removes trailing spaces and normalizes line endings', () => {
  assert.equal(trimLines('a  \r\nb '), 'a\nb');
  assert.equal(trimLines('  a b  \r\n  \nb \r\n'), '  a b\n\nb\n');
  assert.equal(trimLines(''), '');
  assert.equal(trimLines('   '), '');
  assert.equal(trimLines('a\t  \r\nb \r\r\nc\u2028  '), 'a\t\nb \r\nc\u2028');
});
