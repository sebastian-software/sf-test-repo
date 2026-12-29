// Breaks one paragraph between words into lines of at most `width` characters; a longer word stays whole.
export function softWrap(text, width) {
  if (!Number.isInteger(width) || width < 1) throw new RangeError('width must be a positive integer');
  const lines = [];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const extended = `${lines.at(-1)} ${word}`;
    if (lines.length > 0 && [...extended].length <= width) lines[lines.length - 1] = extended;
    else lines.push(word);
  }
  return lines.join('\n');
}
