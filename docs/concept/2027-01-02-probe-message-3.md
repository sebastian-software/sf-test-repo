# Line end cleanup (probe message-3)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** Callers remove the spaces and tabs at the end of every line with one function.
- **First version:** 1 work package, one function with its test: `trimEnds(text)` in `spacing`.
- **Non-goals:** No change to existing functions. No options.
- **Decisions:** the function stands alone and imports no other one.
- **Risks:** None known beyond ordinary implementation errors.
- **Checks:** `npm run check:spacing`.

## Problem and motivation

Trailing spaces in pasted text make equal texts differ.

## Target users and use cases

- Developers who work with texts of this library: store pasted text.

## Solution sketch

One small function beside the existing ones in `areas/spacing/`.

## Scope

### In scope (first version)

- Remove the spaces and tabs at the end of every line.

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

1. `trimEnds(text)`
   - Goal: stored text without invisible differences.
   - Scope: `areas/spacing/`: its file, its test, the export in `index.mjs` and the `README.md` line.
   - Done when: `trimEnds('a  \nb\t')` returns `'a\nb'`, spaces at the start of a line stay, an empty text returns `''`, and `npm run check:spacing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2027-01-02-probe-message-3.md: add trimEnds(text) to the spacing area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
