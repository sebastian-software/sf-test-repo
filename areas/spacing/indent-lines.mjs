// Adds ASCII spaces to each non-empty line while preserving line endings.
export function indentLines(text, count) {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError('count must be a non-negative integer');
  }
  if (count === 0 || text.length === 0) return text;

  let prefix;
  let indented = '';
  let lineStart = 0;

  while (lineStart < text.length) {
    const newline = text.indexOf('\n', lineStart);
    const lineEnd = newline === -1 ? text.length : newline + 1;
    let contentEnd = newline === -1 ? lineEnd : newline;
    if (newline > lineStart && text[newline - 1] === '\r') contentEnd -= 1;

    if (contentEnd > lineStart) {
      prefix ??= ' '.repeat(count);
      indented += prefix;
    }
    indented += text.slice(lineStart, lineEnd);
    lineStart = lineEnd;
  }

  return indented;
}
