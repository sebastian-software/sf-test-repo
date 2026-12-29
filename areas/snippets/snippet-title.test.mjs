import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { snippetPath, snippetTitle } from './index.mjs';

test('reads the title of a snippet by its name', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'snippets-'));
  t.after(() => rm(root, { recursive: true }));
  await writeFile(snippetPath(root, 'greeting.md'), '# Hello\n');
  assert.equal(await snippetTitle(root, 'greeting.md'), 'Hello');
});

test('returns null when the snippet has no heading', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'snippets-'));
  t.after(() => rm(root, { recursive: true }));
  await writeFile(snippetPath(root, 'body.md'), 'Body text\n# \t\n');
  assert.equal(await snippetTitle(root, 'body.md'), null);
});

test('returns the first valid heading from a CRLF snippet', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'snippets-'));
  t.after(() => rm(root, { recursive: true }));
  await writeFile(
    snippetPath(root, 'headings.md'),
    '####### Invalid\r\n#Missing separator\r\n###\t  First title \t\r\n# Second title\r\n',
  );
  assert.equal(await snippetTitle(root, 'headings.md'), 'First title');
});

test('propagates the error when the snippet is missing', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'snippets-'));
  t.after(() => rm(root, { recursive: true }));
  await assert.rejects(snippetTitle(root, 'missing.md'), {
    code: 'ENOENT',
    path: snippetPath(root, 'missing.md'),
  });
});
