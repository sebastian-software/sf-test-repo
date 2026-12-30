import { countWords } from './count-words.mjs';

const WORDS_PER_MINUTE = 250;

// The minutes the page states for a text: its words at the reading speed, rounded up to whole minutes.
export function readingTime(text) {
  return Math.ceil(countWords(text) / WORDS_PER_MINUTE);
}
