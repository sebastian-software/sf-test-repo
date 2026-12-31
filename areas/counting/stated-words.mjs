import { countWords } from './count-words.mjs';

// The number of words the page states: exact below 1,000, from 1,000 on rounded down to full hundreds.
export function statedWords(text) {
  const words = countWords(text);
  return words < 1000 ? words : Math.floor(words / 100) * 100;
}
