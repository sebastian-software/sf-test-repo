// Returns the words of a text; a word is a run of Unicode letters and digits, everything else separates words.
export function splitWords(text) {
  return text.match(/[\p{L}\p{Nd}]+/gu) ?? [];
}
