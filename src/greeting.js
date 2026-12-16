const DEFAULT_NAME = 'World';

/**
 * Builds the greeting line for a name.
 *
 * A missing, non-string, empty or whitespace-only name falls back to "World";
 * any other name is used with its surrounding whitespace removed.
 *
 * @param {unknown} [name] The name to greet.
 * @returns {string} The line "Hello, <name>!" without a trailing line break.
 */
export function greeting(name) {
  const trimmed = typeof name === 'string' ? name.trim() : '';
  return `Hello, ${trimmed === '' ? DEFAULT_NAME : trimmed}!`;
}
