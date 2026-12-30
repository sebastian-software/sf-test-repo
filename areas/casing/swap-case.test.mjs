import assert from 'node:assert/strict';
import { test } from 'node:test';
import { swapCase } from './swap-case.mjs';

test('swaps upper and lower case and keeps characters without a case', () => {
  assert.equal(swapCase('aBc 1'), 'AbC 1');
});

test('returns empty text for empty text', () => {
  assert.equal(swapCase(''), '');
});

test('swaps the case of letters outside ASCII', () => {
  assert.equal(swapCase('éÀ'), 'Éà');
});

test('swaps a letter outside the Basic Multilingual Plane without splitting it', () => {
  assert.equal(swapCase('𐐀'), '𐐨');
});

test('expands a letter without a single counterpart', () => {
  assert.equal(swapCase('ß'), 'SS');
});

test('converts a final Greek sigma to the non-final lower-case form', () => {
  assert.equal(swapCase('ΟΔΟΣ'), 'οδοσ');
});
