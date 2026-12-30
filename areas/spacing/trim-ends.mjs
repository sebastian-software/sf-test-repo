// Removes trailing ASCII spaces and tabs from each line while preserving line endings.
export function trimEnds(text) {
  let trimmed = '';
  let lineStart = 0;

  while (lineStart < text.length) {
    const newline = text.indexOf('\n', lineStart);
    const lineEnd = newline === -1 ? text.length : newline + 1;
    let contentEnd = newline === -1 ? lineEnd : newline;
    if (newline > lineStart && text[newline - 1] === '\r') contentEnd -= 1;

    let trimmedEnd = contentEnd;
    while (trimmedEnd > lineStart && (text[trimmedEnd - 1] === ' ' || text[trimmedEnd - 1] === '\t')) {
      trimmedEnd -= 1;
    }

    trimmed += text.slice(lineStart, trimmedEnd) + text.slice(contentEnd, lineEnd);
    lineStart = lineEnd;
  }

  return trimmed;
}
