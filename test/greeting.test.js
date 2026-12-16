import { test } from 'node:test';
import assert from 'node:assert/strict';

import { greeting } from '../src/greeting.js';

test('greets the world when no name is given', () => {
  assert.equal(greeting(undefined), 'Hello, World!');
  assert.equal(greeting(), 'Hello, World!');
});

test('greets the given name', () => {
  assert.equal(greeting('Ada'), 'Hello, Ada!');
});

test('removes surrounding whitespace from the name', () => {
  assert.equal(greeting('  Ada  '), 'Hello, Ada!');
});

test('greets the world when the name is empty', () => {
  assert.equal(greeting(''), 'Hello, World!');
});

test('greets the world when the name is only whitespace', () => {
  assert.equal(greeting('   '), 'Hello, World!');
});

test('returns the greeting without a line break', () => {
  assert.equal(greeting('Ada').includes('\n'), false);
});
