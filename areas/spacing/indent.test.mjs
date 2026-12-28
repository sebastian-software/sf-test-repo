import assert from 'node:assert/strict';
import { test } from 'node:test';
import { indent } from './index.mjs';

test('indents nonempty lines and normalizes line endings', () => {
  assert.equal(indent('a\n\nb', 2), '  a\n\n  b');
  assert.equal(indent('\r\na\r\n\n\t \r\n', 1), '\n a\n\n \t \n');
  assert.equal(indent('', 2), '');
  assert.equal(indent('\r\n', Number.MAX_SAFE_INTEGER), '\n');
  assert.equal(indent('a\r\nb', 0), 'a\nb');
});

test('preserves lone carriage returns as content', () => {
  assert.equal(indent('a\rb', 1), ' a\rb');
  assert.equal(indent('a\r\r\nb', 1), ' a\r\n b');
});

test('rejects invalid counts even for empty input', () => {
  for (const count of [-1, -0.5, 0.5, undefined, '2', null, NaN, Infinity, -Infinity]) {
    assert.throws(() => indent('', count), RangeError);
    assert.throws(() => indent('a', count), RangeError);
  }
  assert.throws(() => indent(''), RangeError);
});

test('rejects a prefix beyond the runtime string size limit', () => {
  assert.throws(() => indent('a', Number.MAX_SAFE_INTEGER), RangeError);
});
