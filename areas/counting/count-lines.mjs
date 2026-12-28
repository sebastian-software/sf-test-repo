// The number of lines; an empty text has none and a final line break adds none.
export function countLines(text) {
  if (text === '') return 0;
  return text.replace(/\n$/, '').split('\n').length;
}
