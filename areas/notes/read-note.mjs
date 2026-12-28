import { readFile } from 'node:fs/promises';
import path from 'node:path';

// The file of a note below the note directory.
export function notePath(root, name) {
  return path.join(root, name);
}

// The text of a note.
export async function readNote(root, name) {
  return readFile(notePath(root, name), 'utf8');
}
