import { splitWords } from './split-words.mjs';
import { upperFor } from './upper-for.mjs';

// Upper-cases the first character of every word by the rules of the given locale and leaves the rest as it is.
export function titleFor(text, locale) {
  let result = '';
  let end = 0;
  for (const word of splitWords(text)) {
    const start = text.indexOf(word, end);
    const [first] = word;
    result += text.slice(end, start) + upperFor(first, locale) + word.slice(first.length);
    end = start + word.length;
  }
  return result + text.slice(end);
}
