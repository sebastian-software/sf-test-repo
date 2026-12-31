import { countLines, readingTime } from './index.mjs';

// One entry per function: whether it holds for two random texts and a random count.
export const invariants = {
  countLines: (first) => Number.isInteger(countLines(first)) && countLines(first) >= 0,
  readingTime: (first) => readingTime(first) === (first.trim() === '' ? 0 : 1),
};
