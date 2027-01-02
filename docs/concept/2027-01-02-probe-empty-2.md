# Blank line count (probe empty-2)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** Callers count the blank lines of a text with one function.
- **First version:** 1 work package, one function with its test: `countBlankLines(text)` in `counting`.
- **Non-goals:** No change to existing functions. No options.
- **Decisions:** the function stands alone and imports no other one.
- **Risks:** None known beyond ordinary implementation errors.
- **Checks:** `npm run check:counting`.

## Problem and motivation

Callers check by hand whether a text has too many blank lines.

## Target users and use cases

- Developers who work with texts of this library: check the layout of a text.

## Solution sketch

One small function beside the existing ones in `areas/counting/`.

## Scope

### In scope (first version)

- Count the lines that are empty or hold only spaces and tabs.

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

1. `countBlankLines(text)`
   - Goal: a layout check in one call.
   - Scope: `areas/counting/`: its file, its test, the export in `index.mjs` and the `README.md` line.
   - Done when: `countBlankLines('a\n\n \nb')` returns `2`, a text without blank lines returns `0`, an empty text returns `0`, and `npm run check:counting` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2027-01-02-probe-empty-2.md: add countBlankLines(text) to the counting area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
