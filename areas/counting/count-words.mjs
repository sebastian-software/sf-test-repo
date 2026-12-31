// The number of words; white space and hyphens inside a word separate them, hyphens on their own count as one.
export function countWords(text) {
  return text.match(/[^\s-]+|(?<!\S)-+(?!\S)/g)?.length ?? 0;
}
