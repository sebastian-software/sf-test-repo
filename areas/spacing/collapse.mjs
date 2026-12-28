// Replaces every run of whitespace with one space and trims both ends.
export function collapse(text) {
  return text.replace(/\s+/g, ' ').trim();
}
