// Alternates characters from both texts, then appends any remainder.
export function interleave(first, second) {
  const secondCharacters = second[Symbol.iterator]();
  let result = '';

  for (const character of first) {
    result += character + (secondCharacters.next().value ?? '');
  }
  for (const character of secondCharacters) {
    result += character;
  }

  return result;
}
