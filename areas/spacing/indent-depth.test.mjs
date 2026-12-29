import assert from 'node:assert/strict';
import { test } from 'node:test';
import { indentDepth } from './index.mjs';

test('measures mixed indentation at successive tab stops', () => {
  assert.equal(indentDepth('\t  a', 4), 6);
  assert.equal(indentDepth(' \t a', 4), 5);
  assert.equal(indentDepth('    \ta', 4), 8);
  assert.equal(indentDepth('\t \tb', 3), 6);
});

test('measures whitespace-only and empty lines', () => {
  assert.equal(indentDepth(' \t', 4), 4);
  assert.equal(indentDepth('   ', 4), 3);
  assert.equal(indentDepth('', 4), 0);
});

test('stops measuring at the first character other than a space or tab', () => {
  assert.equal(indentDepth('a\tb', 4), 0);
  assert.equal(indentDepth('  a\tb', 4), 2);
  assert.equal(indentDepth(' \u00a0\ta', 4), 1);
  assert.equal(indentDepth(' \r\ta', 4), 1);
});

test('expands only the prefix even with a very large width', () => {
  assert.equal(indentDepth('  a\tb', 2 ** 53), 2);
  assert.throws(() => indentDepth('\ta', 2 ** 53), RangeError);
});

test('rejects invalid widths even when the prefix is empty or has no tabs', () => {
  for (const width of [0, -1, 1.5, NaN, Infinity, '4', undefined]) {
    assert.throws(() => indentDepth('a', width), RangeError);
    assert.throws(() => indentDepth('  a', width), RangeError);
  }
});
