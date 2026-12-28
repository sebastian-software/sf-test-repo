import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hardWrap } from './hard-wrap.mjs';

test('breaks at the width', () => {
  assert.equal(hardWrap('abcdef', 4), 'abcd\nef');
  assert.equal(hardWrap('', 4), '');
  assert.throws(() => hardWrap('a', 0), RangeError);
});
