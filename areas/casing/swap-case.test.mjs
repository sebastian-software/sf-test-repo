import assert from 'node:assert/strict';
import { test } from 'node:test';
import { swapCase } from './swap-case.mjs';

test('swaps upper and lower case of every letter', () => {
  assert.equal(swapCase('Hello 1'), 'hELLO 1');
});

test('returns an empty string for an empty text', () => {
  assert.equal(swapCase(''), '');
});

test('keeps digits, spaces and punctuation as they are', () => {
  assert.equal(swapCase("Don't, 2 OK!"), "dON'T, 2 ok!");
});

test('swaps letters outside ASCII and writes ß as SS', () => {
  assert.equal(swapCase('Äpfel'), 'äPFEL');
  assert.equal(swapCase('Straße'), 'sTRASSE');
});

test('swaps letters outside the basic plane as whole characters', () => {
  assert.equal(swapCase('𐐀𐐨'), '𐐨𐐀');
});
