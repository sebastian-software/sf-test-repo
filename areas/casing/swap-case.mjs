// Turns upper case into lower case and lower case into upper case, one code point at a time.
export function swapCase(text) {
  return Array.from(text, (char) => {
    const upper = char.toUpperCase();
    return char === upper ? char.toLowerCase() : upper;
  }).join('');
}
