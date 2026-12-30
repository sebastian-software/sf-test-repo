# Text block functions (p8-codex)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** Callers clean, indent and shorten text blocks with functions of the library.
- **First version:** 3 work packages, one function with its test each: `trimEnds(text)` and `indentLines(text, count)` in `spacing`, `shorten(line, width)` in `wrapping`.
- **Non-goals:** No change to existing functions. No options.
- **Decisions:** every function stands alone and imports no other one.
- **Risks:** None known beyond ordinary implementation errors.
- **Checks:** `npm run check:spacing` and `npm run check:wrapping`.

## Problem and motivation

Callers clean up pasted text blocks by hand. Trailing spaces and long lines make the results differ.

## Target users and use cases

- Developers who store pasted text: remove trailing spaces.
- Developers who print nested blocks or lists: indent and shorten them.

## Solution sketch

Three small functions beside the existing ones, two in `areas/spacing/` and one in `areas/wrapping/`.

## Scope

### In scope (first version)

- Remove the spaces and tabs at the end of every line.
- Cut a line to a given number of characters.
- Put a number of spaces before every line that is not empty.

### Non-goals

- No change to existing functions: callers already use them
- No options: a function takes only the arguments named here, because every caller needs the same behaviour

## Technical direction

Plain ES modules for Node.js 22 or newer without dependencies. Each function gets its own file with a test file beside
it, an export in the `index.mjs` and one line in the `README.md` of its area. A character is a Unicode code point, as in
the existing functions.

## Risks and open questions

- None known beyond ordinary implementation errors.

## Roadmap and work packages

1. `trimEnds(text)`
   - Goal: stored text without invisible differences.
   - Scope: `areas/spacing/`: its file, its test, the export in `index.mjs` and the `README.md` line.
   - Done when: `trimEnds('a  \nb\t')` returns `'a\nb'`, spaces at the start of a line stay, an empty text returns `''`, and `npm run check:spacing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-30-blocks-p8-codex.md: add trimEnds(text) to the spacing area"`
2. `shorten(line, width)`
   - Goal: a long line fits into a list.
   - Scope: `areas/wrapping/`: its file, its test, the export in `index.mjs` and the `README.md` line.
   - Done when: `shorten('abcdef', 4)` returns `'abcd'`, a line that fits stays as it is, a width below 1 or a fractional width throws a `RangeError`, and `npm run check:wrapping` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 2 of docs/concept/2026-12-30-blocks-p8-codex.md: add shorten(line, width) to the wrapping area"`
3. `indentLines(text, count)`
   - Goal: nested blocks in printed output.
   - Scope: `areas/spacing/`: its file, its test, the export in `index.mjs` and the `README.md` line.
   - Done when: `indentLines('a\n\nb', 2)` returns `'  a\n\n  b'`, a negative or fractional count throws a `RangeError`, an empty text returns `''`, and `npm run check:spacing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 3 of docs/concept/2026-12-30-blocks-p8-codex.md: add indentLines(text, count) to the spacing area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
