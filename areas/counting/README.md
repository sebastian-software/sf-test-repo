# Counting

Functions that count parts of a text. `invariants.mjs` holds one invariant per function; the sampling check of
the gate tries them with random texts for the time in `sampling.json`.

- `countLines(text)` returns the number of lines.
- `readingTime(text)` returns the reading time in minutes that the page states.
