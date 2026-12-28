# Interleaving and word count (e-codex)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** Two texts can be interleaved without losing characters, and the words of a text can be counted.
- **First version:** 2 work packages, one function with its test each: `interleave(first, second)`, `countWords(text)`.
- **Non-goals:** No random order. No options.
- **Decisions:** a word is a run of characters without whitespace; interleaving starts with the first text.
- **Risks:** The gate of `shuffle` runs for about 25 minutes because of its sampling check.
- **Checks:** `npm run check:shuffle` and `npm run check:counting`.

## Problem and motivation

Puzzle authors interleave texts by hand and lose characters, and they count the words of a puzzle in another tool.

## Target users and use cases

- Puzzle authors: mix two texts character by character.
- Puzzle authors: see how many words a puzzle has.

## Solution sketch

One function in each of two areas. They do not depend on each other.

## Scope

### In scope (first version)

- Mix two texts character by character.
- Count the words of a text.

### Non-goals

- No random order: results are always the same for the same input, so that a puzzle can be repeated
- No options: a function takes only the arguments named here, because every caller needs the same behaviour

## Technical direction

Plain ES modules for Node.js 22 or newer without dependencies, all in `areas/shuffle/` and `areas/counting/`. Each function gets its own file with a
test file beside it, an export in `index.mjs` and one line in the `README.md` of the area. `areas/shuffle/invariants.mjs` gets
one invariant for the new function there.

## Risks and open questions

- The gate of `shuffle` runs for about 25 minutes because of its sampling check.

## Roadmap and work packages

1. `interleave(first, second)`
   - Goal: a mixed text that keeps every character.
   - Scope: `areas/shuffle/`: its file, its test, the export, the `README.md` line and one entry in `invariants.mjs`.
   - Done when: `interleave('ace', 'bd')` returns `abcde`, the rest of the longer text follows at the end, `invariants.mjs` checks that no character is lost, and `npm run check:shuffle` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-28-shuffle-counting-e-codex.md: add interleave(first, second) to the shuffle area"`
2. `countWords(text)`
   - Goal: the size of a puzzle.
   - Scope: `areas/counting/`: its file, its test, the export and the `README.md` line.
   - Done when: `countWords('one two\nthree')` returns `3`, an empty text returns `0`, and `npm run check:counting` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 2 of docs/concept/2026-12-28-shuffle-counting-e-codex.md: add countWords(text) to the counting area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
