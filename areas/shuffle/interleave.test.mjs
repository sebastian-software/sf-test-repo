import assert from 'node:assert/strict';
import { test } from 'node:test';
import { interleave } from './index.mjs';

test('alternates characters and appends the remaining text', () => {
  assert.equal(interleave('ace', 'bd'), 'abcde');
  assert.equal(interleave('ac', 'bdef'), 'abcdef');
});

test('handles empty inputs', () => {
  assert.equal(interleave('', 'abc'), 'abc');
  assert.equal(interleave('abc', ''), 'abc');
  assert.equal(interleave('', ''), '');
});

test('preserves repeated characters and whitespace', () => {
  assert.equal(interleave('a a', 'a  '), 'aa  a ');
});

test('alternates supplementary-plane characters as iterator elements', () => {
  assert.equal(interleave('😀a', 'bc'), '😀bac');
});

test('preserves isolated surrogate units when they become adjacent', () => {
  assert.equal(interleave('\ud83d', '\ude00'), '\ud83d\ude00');
});
