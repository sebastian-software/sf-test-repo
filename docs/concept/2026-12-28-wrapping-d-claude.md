# Wrapping at word boundaries (d-claude)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** The `wrapping` area can break a paragraph without cutting words.
- **First version:** 1 work package, one function with its test each: `softWrap(text, width)`.
- **Non-goals:** No hyphenation. No options.
- **Decisions:** a word longer than the width stays whole.
- **Risks:** A word longer than the width makes its line longer than the width.
- **Checks:** `npm run check:wrapping`.

## Problem and motivation

The only function of the area cuts words in the middle, so its result is hard to read in a terminal.

## Target users and use cases

- Developers who print help texts: wrap a paragraph at the width of the terminal.

## Solution sketch

One function beside the existing `hardWrap`.

## Scope

### In scope (first version)

- Break a paragraph at spaces so that no word is cut.

### Non-goals

- No hyphenation: words are never split, because that needs a dictionary
- No options: a function takes only the arguments named here, because every caller needs the same behaviour

## Technical direction

Plain ES modules for Node.js 22 or newer without dependencies, all in `areas/wrapping/`. Each function gets its own file with a
test file beside it, an export in `index.mjs` and one line in the `README.md` of the area. A word longer than the width gets a line of its
own.

## Risks and open questions

- A word longer than the width makes its line longer than the width.

## Roadmap and work packages

1. `softWrap(text, width)`
   - Goal: readable paragraphs at any width.
   - Scope: `areas/wrapping/`: its file, its test, the export and the `README.md` line.
   - Done when: `softWrap('one two three', 7)` returns `'one two\nthree'`, a longer word stands alone on its line, a width below 1 throws a `RangeError`, and `npm run check:wrapping` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-28-wrapping-d-claude.md: add softWrap(text, width) to the wrapping area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
