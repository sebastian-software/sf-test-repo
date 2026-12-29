// Lower-cases the text and joins its words, runs of Unicode letters and digits with their combining marks, with hyphens.
export function kebabCase(text) {
  const words = text.toLowerCase().match(/[\p{L}\p{Nd}][\p{L}\p{Nd}\p{M}]*/gu) ?? [];
  return words.join('-');
}
