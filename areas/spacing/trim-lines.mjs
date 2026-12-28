import { splitLines } from './split-lines.mjs';

// Removes trailing ASCII spaces from each line and joins the lines with LF.
export function trimLines(text) {
  return splitLines(text)
    .map((line) => {
      let end = line.length;
      while (end > 0 && line[end - 1] === ' ') {
        end -= 1;
      }
      return line.slice(0, end);
    })
    .join('\n');
}
