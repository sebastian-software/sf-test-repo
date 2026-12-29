# Shuffle

Functions that reorder characters and lose none. `invariants.mjs` holds one invariant per function; the
sampling check of the gate tries them with random texts for the time in `sampling.json`.

- `rotate(text, count)` moves the first characters to the end.
- `interleave(first, second)` alternates characters starting with the first input, then appends the longer input's remainder in order.
