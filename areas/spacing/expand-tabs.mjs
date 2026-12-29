import { splitLines } from './split-lines.mjs';

// Replaces tabs with spaces up to the next tab stop and joins lines with LF.
export function expandTabs(text, tabWidth) {
  if (!Number.isInteger(tabWidth) || tabWidth < 1) {
    throw new RangeError('tabWidth must be a positive integer');
  }

  return splitLines(text)
    .map((line) => {
      let expanded = '';
      let column = 0;
      for (const character of line) {
        if (character === '\t') {
          const spaces = tabWidth - (column % tabWidth);
          expanded += ' '.repeat(spaces);
          column += spaces;
        } else {
          expanded += character;
          column += 1;
        }
      }
      return expanded;
    })
    .join('\n');
}
