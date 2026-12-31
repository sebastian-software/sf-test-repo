import { mirror, rotate } from './index.mjs';

const sorted = (text) => [...text].sort().join('');

// One entry per function: whether it holds for two random texts and a random count.
export const invariants = {
  mirror: (first) => mirror(mirror(first)) === first,
  rotate: (first, second, count) => sorted(rotate(first, count)) === sorted(first),
};
