import { splitLines } from './split-lines.mjs';

// Prefixes nonempty lines with spaces and joins the lines with LF.
export function indent(text, count) {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError('count must be a nonnegative integer');
  }

  let prefix;
  return splitLines(text)
    .map((line) => {
      if (line.length === 0) return line;
      prefix ??= ' '.repeat(count);
      return prefix + line;
    })
    .join('\n');
}
