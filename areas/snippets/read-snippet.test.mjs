import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { snippetPath, readSnippet } from './read-snippet.mjs';

test('reads a snippet by its name', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'snippets-'));
  t.after(() => rm(root, { recursive: true }));
  await writeFile(snippetPath(root, 'greeting.md'), '# Hello\n');
  assert.equal(await readSnippet(root, 'greeting.md'), '# Hello\n');
});
