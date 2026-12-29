// Joins lowercased runs of Unicode letters and decimal digits with hyphens.
export function dashWords(text) {
  const words = text.match(/[\p{Letter}\p{Decimal_Number}]+/gu) ?? [];
  return words.map((word) => word.toLowerCase()).join('-');
}
