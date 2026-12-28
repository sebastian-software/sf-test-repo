import { readFile } from 'node:fs/promises';
import path from 'node:path';

// The file of a snippet below the snippet directory.
export function snippetPath(root, name) {
  return path.join(root, name);
}

// The text of a snippet.
export async function readSnippet(root, name) {
  return readFile(snippetPath(root, name), 'utf8');
}
