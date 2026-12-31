# Shuffle

Functions that reorder characters and lose none. `invariants.mjs` holds one invariant per function; the
sampling check of the gate tries them with random texts for the time in `sampling.json`.

- `mirror(text)` returns the characters in reverse order.
- `rotate(text, count)` moves the first characters to the end.
