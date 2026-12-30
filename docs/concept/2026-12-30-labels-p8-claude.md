# Label functions (p8-claude)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** Callers format short labels and number columns with functions of the library.
- **First version:** 3 work packages, one function with its test each: `swapCase(text)` and `kebabCase(text)` in `casing`, `padLeft(line, width)` in `padding`.
- **Non-goals:** No change to existing functions. No options.
- **Decisions:** every function stands alone and imports no other one.
- **Risks:** None known beyond ordinary implementation errors.
- **Checks:** `npm run check:casing` and `npm run check:padding`.

## Problem and motivation

Callers format labels and number columns by hand, each in a slightly different way.

## Target users and use cases

- Developers who print tables: align numbers to the right.
- Developers who show labels: change their case or derive a name part from them.

## Solution sketch

Three small functions beside the existing ones, two in `areas/casing/` and one in `areas/padding/`.

## Scope

### In scope (first version)

- Swap upper and lower case of every letter.
- Put spaces before a line until it has a given width.
- Join the words of a label with hyphens in lower case.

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

1. `swapCase(text)`
   - Goal: show the opposite case of a label.
   - Scope: `areas/casing/`: its file, its test, the export in `index.mjs` and the `README.md` line.
   - Done when: `swapCase('aBc 1')` returns `'AbC 1'`, an empty text returns `''`, and `npm run check:casing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-30-labels-p8-claude.md: add swapCase(text) to the casing area"`
2. `padLeft(line, width)`
   - Goal: numbers in a column end at the same place.
   - Scope: `areas/padding/`: its file, its test, the export in `index.mjs` and the `README.md` line.
   - Done when: `padLeft('7', 3)` returns `'  7'`, a line longer than the width stays as it is, a negative or fractional width throws a `RangeError`, and `npm run check:padding` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 2 of docs/concept/2026-12-30-labels-p8-claude.md: add padLeft(line, width) to the padding area"`
3. `kebabCase(text)`
   - Goal: a label can serve as part of a file name.
   - Scope: `areas/casing/`: its file, its test, the export in `index.mjs` and the `README.md` line.
   - Done when: `kebabCase('My first  Label')` returns `'my-first-label'`, words are separated by white space only, an empty text returns `''`, and `npm run check:casing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 3 of docs/concept/2026-12-30-labels-p8-claude.md: add kebabCase(text) to the casing area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
