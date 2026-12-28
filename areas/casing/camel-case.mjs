import { capitalize } from './capitalize.mjs';
import { splitWords } from './split-words.mjs';

// Joins the words of a text without a separator; every word is lower-cased, and all but the first are capitalized.
export function camelCase(text) {
  return splitWords(text)
    .map((word) => word.toLowerCase())
    .map((word, index) => (index === 0 ? word : capitalize(word)))
    .join('');
}
