// The address segment derived from a snippet title.
export function snippetSlug(title) {
  const normalizedTitle = title.toLowerCase().normalize('NFC');
  const runs = normalizedTitle.match(/[\p{Letter}\p{Decimal_Number}]+/gu);
  return runs?.join('-') ?? '';
}
