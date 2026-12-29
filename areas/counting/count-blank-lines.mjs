// Count LF-delimited lines containing only spaces and tabs, including empty lines.
export function countBlankLines(text) {
  if (text === '') return 0;
  const lines = text.replace(/\n$/, '').split('\n');
  return lines.filter((line) => !/[^ \t]/.test(line)).length;
}
