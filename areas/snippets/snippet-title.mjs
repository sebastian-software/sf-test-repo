import { readSnippet } from './read-snippet.mjs';

export async function snippetTitle(root, name) {
  const text = await readSnippet(root, name);
  for (const line of text.split(/\r?\n/)) {
    const heading = /^#{1,6}[ \t]([\s\S]*)$/.exec(line);
    const title = heading?.[1].trim();
    if (title) return title;
  }
  return null;
}
