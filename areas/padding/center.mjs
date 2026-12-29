// Adds spaces on both sides up to `width`, with any extra space at the end.
export function center(line, width) {
  if (!Number.isInteger(width) || width < 0) {
    throw new RangeError('width must be a non-negative integer');
  }

  const padding = width - [...line].length;
  if (padding <= 0) return line;

  const leading = Math.floor(padding / 2);
  return ' '.repeat(leading) + line + ' '.repeat(padding - leading);
}
