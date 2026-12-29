// Alternates characters from both inputs, starting with the first.
export function interleave(first, second) {
  const firstCharacters = [...first];
  const secondCharacters = [...second];
  const pairCount = Math.min(firstCharacters.length, secondCharacters.length);
  const characters = [];

  for (let index = 0; index < pairCount; index += 1) {
    characters.push(firstCharacters[index], secondCharacters[index]);
  }

  return characters
    .concat(firstCharacters.slice(pairCount), secondCharacters.slice(pairCount))
    .join('');
}
