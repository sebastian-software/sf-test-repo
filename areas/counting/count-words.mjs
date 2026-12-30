// The number of words; white space separates them, and so does a hyphen with a character other than white space or a hyphen directly on both sides.
export function countWords(text) {
  return text.split(/\s+|(?<=[^\s-])-(?=[^\s-])/).filter(Boolean).length;
}
