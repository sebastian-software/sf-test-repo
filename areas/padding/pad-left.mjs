// Prepends spaces until the line has `width` characters; a longer line stays as it is.
export function padLeft(line, width) {
  if (!Number.isInteger(width) || width < 0) throw new RangeError('width must be a non-negative integer');
  return ' '.repeat(Math.max(0, width - [...line].length)) + line;
}
