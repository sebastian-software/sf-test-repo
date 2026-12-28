// Lower-cases every upper-case character and upper-cases all others; characters without a case stay as they are.
export function swapCase(text) {
  return [...text]
    .map((character) => {
      const lower = character.toLowerCase();
      return character === lower ? character.toUpperCase() : lower;
    })
    .join('');
}
