import { countLines, countWords, readingTime, statedWords } from './index.mjs';

// One entry per function: whether it holds for two random texts and a random count.
export const invariants = {
  countLines: (first) => Number.isInteger(countLines(first)) && countLines(first) >= 0,
  countWords: (first, second) =>
    countWords(`${first} ${second}`) === countWords(first) + countWords(second) &&
    countWords(first.replaceAll(/(?<=[^\s-])-+(?=[^\s-])/g, ' ')) === countWords(first),
  readingTime: (first) => readingTime(first) === (first.trim() === '' ? 0 : 1),
  // A random text is too short to reach 1,000 words, so it is repeated to cover both sides of the limit.
  statedWords: (first, _second, count) => {
    const text = `${first} `.repeat(count * 10);
    const exact = countWords(text);
    const stated = statedWords(text);
    if (exact < 1000) return stated === exact;
    return stated % 100 === 0 && stated <= exact && exact - stated < 100;
  },
};
