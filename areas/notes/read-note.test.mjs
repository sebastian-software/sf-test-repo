import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { notePath, readNote } from './read-note.mjs';

test('reads a note by its name', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'notes-'));
  t.after(() => rm(root, { recursive: true }));
  await writeFile(notePath(root, 'welcome.md'), '# Hello\n');
  assert.equal(await readNote(root, 'welcome.md'), '# Hello\n');
});
