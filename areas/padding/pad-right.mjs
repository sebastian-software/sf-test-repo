// Appends spaces until the line has `width` characters; a longer line stays as it is.
export function padRight(line, width) {
  if (!Number.isInteger(width) || width < 0) throw new RangeError('width must not be negative');
  return line + ' '.repeat(Math.max(0, width - [...line].length));
}
