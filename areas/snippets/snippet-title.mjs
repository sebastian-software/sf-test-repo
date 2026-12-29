import { readSnippet } from './read-snippet.mjs';

// The first nonempty hash-style heading in a snippet.
export async function snippetTitle(root, name) {
  const text = await readSnippet(root, name);
  for (const line of text.split(/\r?\n/)) {
    const opening = /^ {0,3}#{1,6}(?=[ \t])/.exec(line);
    if (!opening) continue;

    // Keep the separator so it can also precede a closing run on an empty heading.
    const title = line.slice(opening[0].length).replace(/[ \t]#+[ \t]*$/, '').trim();
    if (title) return title;
  }
  return null;
}
