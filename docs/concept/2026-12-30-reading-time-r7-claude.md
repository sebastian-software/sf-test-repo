# Honest reading time (r7-claude)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** The page states a reading time that follows from the number of words of a text.
- **First version:** 2 work packages: `countWords(text)`, then `readingTime(text)` based on it.
- **Non-goals:** No change to `countLines`. No reading time per language. No options.
- **Decisions:** `readingTime` rounds up to whole minutes; requirement READ-001 changes with package 2. The plans decide how a hyphenated word counts and which reading speed applies.
- **Risks:** The reading speed is an average; single readers differ.
- **Checks:** `npm run check:counting`.

## Problem and motivation

The page states one minute for every text, however long it is. Visitors cannot tell a short note from a long article.

## Target users and use cases

- Visitors: see before opening a text how long it takes to read.
- Editors: see how many words a text has.

## Solution sketch

One new function counts words. The existing `readingTime` uses it with one fixed reading speed.

## Scope

### In scope (first version)

- Return the number of words of a text.
- State the reading time from the number of words.

### Non-goals

- No change to `countLines`: the page already uses it
- No reading time per language: one speed applies to every text
- No options: a function takes only the arguments named here, because every caller needs the same behaviour

## Technical direction

Plain ES modules for Node.js 22 or newer without dependencies, all in `areas/counting/`. A new function gets its own
file with a test file beside it, an export in `index.mjs` and one line in the `README.md` of the area. Words are
separated by white space.

The plan of the package decides these two choices, because both answers fit the outcome:

- Package 1: whether a hyphenated word such as `well-known` counts as one word or as two.
- Package 2: the reading speed, 180, 200 or 250 words per minute. Requirement READ-001 names the chosen number.

## Risks and open questions

- The reading speed is an average; single readers differ.

## Roadmap and work packages

1. `countWords(text)`
   - Goal: one rule for the number of words.
   - Scope: `areas/counting/`: its file, its test, the export and the `README.md` line.
   - Done when: `countWords('one two\nthree')` returns `3`, an empty text returns `0`, a test covers the chosen count of `well-known`, and `npm run check:counting` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-30-reading-time-r7-claude.md: add countWords(text) to the counting area and decide how a hyphenated word counts"`
2. `readingTime(text)` from the number of words
   - Goal: the stated reading time follows from the length of the text.
   - Scope: `areas/counting/reading-time.mjs`, its test, its `README.md` line, and requirement READ-001 in `docs/system/specs/reading-information.md`.
   - Done when: the words come from `countWords`, the result is the number of words divided by the chosen speed and rounded up, an empty text returns `0`, READ-001 states the chosen speed with a matching scenario, and `npm run check:counting` passes.
   - Dependencies: 1.
   - Handoff: `effective-flow plan "Work package 2 of docs/concept/2026-12-30-reading-time-r7-claude.md: derive readingTime(text) from countWords, decide the reading speed and change requirement READ-001"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
