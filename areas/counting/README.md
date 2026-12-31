# Counting

Functions that count parts of a text. `invariants.mjs` holds one invariant per function; the sampling check of
the gate tries them with random texts for the time in `sampling.json`.

- `countLines(text)` returns the number of lines.
- `countWords(text)` returns the number of words; white space separates them and a hyphenated word counts as one.
- `readingTime(text)` returns the reading time in minutes that the page states.
- `statedWords(text)` returns the number of words that the page states, rounded down to full hundreds from 1,000 words on.
