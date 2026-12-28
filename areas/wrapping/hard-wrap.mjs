// Breaks a text into lines of at most `width` characters, also inside words.
export function hardWrap(text, width) {
  if (!Number.isInteger(width) || width < 1) throw new RangeError('width must be a positive integer');
  const characters = [...text];
  const lines = [];
  for (let index = 0; index < characters.length; index += width) {
    lines.push(characters.slice(index, index + width).join(''));
  }
  return lines.join('\n');
}
