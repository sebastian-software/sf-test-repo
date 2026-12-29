export function snippetLength(text) {
  return text.match(/\S+/g)?.length ?? 0;
}
