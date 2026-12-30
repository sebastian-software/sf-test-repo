// Joins the words of a text, separated by whitespace only, with hyphens in lower case.
export function kebabCase(text) {
  return text.trim().replace(/\s+/g, '-').toLowerCase();
}
