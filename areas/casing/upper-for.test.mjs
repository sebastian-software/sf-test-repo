import assert from 'node:assert/strict';
import { test } from 'node:test';
import { upperFor } from './upper-for.mjs';

test('upper-cases i with a dot by the Turkish rules', () => {
  assert.equal(upperFor('istanbul', 'tr'), 'İSTANBUL');
});

test('upper-cases i without a dot by the English rules', () => {
  assert.equal(upperFor('istanbul', 'en'), 'ISTANBUL');
});

test('upper-cases the Turkish dotless ı to I', () => {
  assert.equal(upperFor('ırmak', 'tr'), 'IRMAK');
});

test('drops the accent and marks the separated vowel in Greek', () => {
  assert.equal(upperFor('Μάιος', 'el'), 'ΜΑΪΟΣ');
});

test('returns an empty string for an empty text', () => {
  assert.equal(upperFor('', 'tr'), '');
});

test('keeps digits, spaces and punctuation as they are', () => {
  assert.equal(upperFor('Hello 1!', 'en'), 'HELLO 1!');
});

test('writes ß as SS in a locale without rules of its own', () => {
  assert.equal(upperFor('straße', 'de'), 'STRASSE');
});

test('throws a RangeError for an invalid language tag', () => {
  assert.throws(() => upperFor('istanbul', 'x'), RangeError);
});
