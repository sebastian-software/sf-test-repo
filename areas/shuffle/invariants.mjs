import { interleave, rotate } from './index.mjs';

const sorted = (text) => JSON.stringify([...text].sort());

// One entry per function: whether it holds for two random texts and a random count.
export const invariants = {
  interleave: (first, second) => sorted(interleave(first, second)) === sorted(first + second),
  rotate: (first, second, count) => sorted(rotate(first, count)) === sorted(first),
};
