// The number of words; only white space separates them, so a hyphenated word counts as one.
export function countWords(text) {
  return text.match(/\S+/g)?.length ?? 0;
}
