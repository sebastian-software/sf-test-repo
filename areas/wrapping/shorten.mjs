// Keeps the first `width` Unicode code points of a line.
export function shorten(line, width) {
  if (!Number.isInteger(width) || width < 1) throw new RangeError('width must be a positive integer');

  let offset = 0;
  let count = 0;
  for (const character of line) {
    offset += character.length;
    count += 1;
    if (count === width) return line.slice(0, offset);
  }
  return line;
}
