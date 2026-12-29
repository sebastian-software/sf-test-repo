// Joins lowercase runs of letters and decimal digits with hyphens.
export function dashWords(text) {
  const words = text.toLowerCase().match(/[\p{L}\p{Nd}]+/gu) ?? [];
  return words.join('-');
}
