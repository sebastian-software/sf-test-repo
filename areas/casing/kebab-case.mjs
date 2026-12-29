// Lower-cases the words of any script and joins them with single hyphens; everything else only separates words.
export function kebabCase(text) {
  const words = text.toLowerCase().match(/[\p{L}\p{Nd}][\p{L}\p{Nd}\p{M}]*/gu) ?? [];
  return words.join('-');
}
