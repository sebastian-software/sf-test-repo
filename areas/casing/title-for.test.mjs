import assert from 'node:assert/strict';
import { test } from 'node:test';
import { titleFor } from './title-for.mjs';

test('upper-cases the first letter of every word by the Turkish rules', () => {
  assert.equal(titleFor('izmir ilk', 'tr'), 'İzmir İlk');
});

test('upper-cases the first letter of every word by the English rules', () => {
  assert.equal(titleFor('izmir ilk', 'en'), 'Izmir Ilk');
});

test('returns an empty string for an empty text', () => {
  assert.equal(titleFor('', 'tr'), '');
});

test('does not check the language tag for an empty text', () => {
  assert.equal(titleFor('', 'x'), '');
});

test('returns a text without words unchanged', () => {
  assert.equal(titleFor(' ,-', 'tr'), ' ,-');
});

test('keeps spaces, punctuation and upper-case letters between and after the first letters', () => {
  assert.equal(titleFor('  hello,  big-World! ', 'en'), '  Hello,  Big-World! ');
});

test('keeps upper-case letters inside a word', () => {
  assert.equal(titleFor('hELLO', 'en'), 'HELLO');
});

test('keeps a word that starts with a digit as it is', () => {
  assert.equal(titleFor('2nd place', 'en'), '2nd Place');
});

test('treats an apostrophe as a word separator', () => {
  assert.equal(titleFor("don't", 'en'), "Don'T");
});

test('finds repeated words and words contained in later ones at their own place', () => {
  assert.equal(titleFor('a a ab', 'en'), 'A A Ab');
});

test('writes a leading ß as SS', () => {
  assert.equal(titleFor('ßa', 'de'), 'SSa');
});

test('upper-cases a whole first character outside the basic plane', () => {
  assert.equal(titleFor('𐐨𐐨', 'en'), '𐐀𐐨');
});

test('drops the accent of a first letter in Greek', () => {
  assert.equal(titleFor('άνθρωπος', 'el'), 'Ανθρωπος');
});

test('throws a RangeError for an invalid language tag', () => {
  assert.throws(() => titleFor('izmir', 'x'), RangeError);
});
