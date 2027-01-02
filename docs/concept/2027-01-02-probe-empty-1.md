# Capitalized words (probe empty-1)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** Callers upper-case the first character of every word with one function.
- **First version:** 1 work package, one function with its test: `capitalizeWords(text)` in `casing`.
- **Non-goals:** No change to existing functions. No options.
- **Decisions:** the function stands alone and imports no other one.
- **Risks:** None known beyond ordinary implementation errors.
- **Checks:** `npm run check:casing`.

## Problem and motivation

Callers build headings by hand from plain words.

## Target users and use cases

- Developers who work with texts of this library: print a heading.

## Solution sketch

One small function beside the existing ones in `areas/casing/`.

## Scope

### In scope (first version)

- Upper-case the first character of every word separated by spaces and leave the rest as it is.

### Non-goals

- No change to existing functions: callers already use them
- No options: the function takes only the arguments named here, because every caller needs the same behaviour

## Technical direction

A plain ES module for Node.js 22 or newer without dependencies. The function gets its own file with a test file beside
it, an export in the `index.mjs` and one line in the `README.md` of its area. A character is a Unicode code point, as in
the existing functions.

## Risks and open questions

- None known beyond ordinary implementation errors.

## Roadmap and work packages

1. `capitalizeWords(text)`
   - Goal: headings in one style.
   - Scope: `areas/casing/`: its file, its test, the export in `index.mjs` and the `README.md` line.
   - Done when: `capitalizeWords('red  fox')` returns `'Red  Fox'`, the spaces between words stay as they are, an empty text returns `''`, and `npm run check:casing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2027-01-02-probe-empty-1.md: add capitalizeWords(text) to the casing area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
