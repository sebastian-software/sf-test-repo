// The number of whitespace-delimited runs in the raw snippet text.
export function snippetLength(text) {
  return text.match(/\S+/g)?.length ?? 0;
}
