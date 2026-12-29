import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kebabCase as exportedKebabCase } from './index.mjs';
import { kebabCase } from './kebab-case.mjs';

test('turns a title into a hyphenated address', () => {
  assert.equal(kebabCase('Hello, big World!'), 'hello-big-world');
  assert.equal(exportedKebabCase('Hello, big World!'), 'hello-big-world');
});

test('returns an empty string without letters or digits', () => {
  assert.equal(kebabCase(''), '');
  assert.equal(kebabCase('!!! ---'), '');
});

test('separates words at everything but letters and digits', () => {
  assert.equal(kebabCase(' -a_b- '), 'a-b');
  assert.equal(kebabCase('Part 2'), 'part-2');
  assert.equal(kebabCase('a½b'), 'a-b');
  assert.equal(kebabCase("Don't panic"), 'don-t-panic');
  assert.equal(kebabCase('helloWorld'), 'helloworld');
});

test('keeps non-ASCII letters in the form of the input', () => {
  assert.equal(kebabCase('Über uns'), 'über-uns');
  assert.equal(kebabCase('U\u0308ber uns'), 'u\u0308ber-uns');
});
