// Moves the first `count` characters to the end.
export function rotate(text, count) {
  const characters = [...text];
  if (characters.length === 0) return '';
  const offset = count % characters.length;
  return [...characters.slice(offset), ...characters.slice(0, offset)].join('');
}
