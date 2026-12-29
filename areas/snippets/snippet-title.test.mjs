import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { snippetTitle } from './index.mjs';

test('reads the first heading as the snippet title', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'snippets-'));
  t.after(() => rm(root, { recursive: true }));
  await writeFile(path.join(root, 'greeting.md'), '# Hello\n');
  assert.equal(await snippetTitle(root, 'greeting.md'), 'Hello');
});

test('skips nonheadings and empty headings in CRLF text', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'snippets-'));
  t.after(() => rm(root, { recursive: true }));
  await writeFile(path.join(root, 'first.md'), 'Body\r\n#hashtag\r\n# ###\r\n## First ##\r\n# Second\r\n');
  assert.equal(await snippetTitle(root, 'first.md'), 'First');
});

test('reads a heading inside a code fence and preserves a literal hash', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'snippets-'));
  t.after(() => rm(root, { recursive: true }));
  await writeFile(path.join(root, 'code.md'), '```\n## Learn C#\n```\n# Later\n');
  assert.equal(await snippetTitle(root, 'code.md'), 'Learn C#');
});

test('recognizes heading indentation, levels, tabs, and closing marks', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'snippets-'));
  t.after(() => rm(root, { recursive: true }));
  await writeFile(path.join(root, 'boundary.md'), '    # Too indented\n####### Too many\n###No separator\n   ######\tTitle *as written*\t### \t\n');
  assert.equal(await snippetTitle(root, 'boundary.md'), 'Title *as written*');
});

test('returns null when no nonempty heading exists', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'snippets-'));
  t.after(() => rm(root, { recursive: true }));
  await writeFile(path.join(root, 'empty.md'), '');
  await writeFile(path.join(root, 'body.md'), 'Body\n#hashtag\n# \n## ###\nTitle\n=====\n');
  assert.equal(await snippetTitle(root, 'empty.md'), null);
  assert.equal(await snippetTitle(root, 'body.md'), null);
});

test('propagates a missing snippet read error', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'snippets-'));
  t.after(() => rm(root, { recursive: true }));
  await assert.rejects(snippetTitle(root, 'missing.md'), { code: 'ENOENT' });
});
