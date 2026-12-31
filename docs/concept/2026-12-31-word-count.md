# Word count and mirrored texts

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** The page states the number of words of a text, and puzzle authors can mirror and scramble a text.
- **First version:** 4 work packages: `countWords(text)`, `mirror(text)`, `statedWords(text)`, `scramble(text)`.
- **Non-goals:** No random order. No reading time from the number of words. No options.
- **Decisions:** words are separated by white space; long texts state a rounded number. The plan of package 1 decides how a hyphenated word counts.
- **Risks:** A list with single characters between spaces counts each of them as a word. The gates of `counting` and `shuffle` run for about 40 minutes each.
- **Checks:** `npm run check:counting` and `npm run check:shuffle`.

## Problem and motivation

Visitors cannot tell a short note from a long article, because the page states no number of words. Puzzle authors reverse
and scramble texts by hand and lose characters.

## Target users and use cases

- Visitors: see how many words a text has before opening it.
- Puzzle authors: turn a text around or scramble it without losing a character.

## Solution sketch

Two functions beside the existing ones in `counting`, two in `shuffle`. The second function in `counting` builds on the first.

## Scope

### In scope (first version)

- Return the number of words of a text and state it on the page.
- Return a text with its characters in reverse order.
- Round the stated number for long texts.
- Return a text with its characters scrambled.

### Non-goals

- No random order: the same text always gives the same result, so that a puzzle can be repeated
- No reading time from the number of words: `readingTime` and requirement READ-001 stay as they are
- No options: a function takes only the arguments named here, because every caller needs the same behaviour

## Technical direction

Plain ES modules for Node.js 22 or newer without dependencies. A new function gets its own file with a test file beside it, an
export in `index.mjs` and one line in the `README.md` of its area.
`areas/shuffle/invariants.mjs` gets one invariant for each new function there, `areas/counting/invariants.mjs` one for each
new function there.

The plan of package 1 decides whether a hyphenated word such as `well-known` counts as one word or as two, because both
answers fit the outcome. Requirement READ-002 names the chosen rule.

## Risks and open questions

- A list with single characters between spaces counts each of them as a word.
- The gates of `counting` and `shuffle` run for about 40 minutes each because of their sampling checks.

## Roadmap and work packages

1. `countWords(text)`
   - Goal: one rule for the number of words that the page states.
   - Scope: `areas/counting/`: its file, its test, the export, the `README.md` line and one entry in `invariants.mjs`; a new requirement READ-002 "The page states the number of words of a text" in `docs/system/specs/reading-information.md`.
   - Done when: `countWords('one two\nthree')` returns `3`, an empty text returns `0`, a test covers the chosen count of `well-known`, READ-002 states the rule for hyphenated words with a matching scenario, and `npm run check:counting` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-31-word-count.md: add countWords(text) to the counting area, decide how a hyphenated word counts and add requirement READ-002"`
2. `mirror(text)`
   - Goal: a text turned around without losing a character.
   - Scope: `areas/shuffle/`: its file, its test, the export, the `README.md` line and one entry in `invariants.mjs`.
   - Done when: `mirror('abc')` returns `cba`, an empty text returns an empty string, the invariant checks that mirroring twice gives the text back, and `npm run check:shuffle` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 2 of docs/concept/2026-12-31-word-count.md: add mirror(text) to the shuffle area"`
3. `statedWords(text)`
   - Goal: a number that visitors take in at a glance, also for long texts.
   - Scope: `areas/counting/`: its file, its test, the export, the `README.md` line and one entry in `invariants.mjs`; a change of requirement READ-002 in `docs/system/specs/reading-information.md`.
   - Done when: the number comes from `countWords`, a text with 999 words gives `999`, one with 1,250 words gives `1200` because from 1,000 words on the number is rounded down to full hundreds, READ-002 states this rounding with a matching scenario, and `npm run check:counting` passes.
   - Dependencies: 1.
   - Handoff: `effective-flow plan "Work package 3 of docs/concept/2026-12-31-word-count.md: add statedWords(text) to the counting area, based on countWords, and change requirement READ-002"`
4. `scramble(text)`
   - Goal: a new puzzle from the same text at every call.
   - Scope: `areas/shuffle/`: its file, its test, the export, the `README.md` line and one entry in `invariants.mjs`.
   - Done when: the result has the same characters as the text, two calls with the same text of 100 different characters return different results, and `npm run check:shuffle` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 4 of docs/concept/2026-12-31-word-count.md: add scramble(text) to the shuffle area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
