# Blank line removal (probe spare-2)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** Callers remove the blank lines of a text with one function.
- **First version:** 1 work package, one function with its test: `removeBlankLines(text)` in `spacing`.
- **Non-goals:** No change to existing functions. No options.
- **Decisions:** the function stands alone and imports no other one.
- **Risks:** None known beyond ordinary implementation errors.
- **Checks:** `npm run check:spacing`.

## Problem and motivation

Callers delete blank lines by hand from pasted text.

## Target users and use cases

- Developers who work with texts of this library: print a compact text.

## Solution sketch

One small function beside the existing ones in `areas/spacing/`.

## Scope

### In scope (first version)

- Remove every line that is empty or holds only spaces and tabs.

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

1. `removeBlankLines(text)`
   - Goal: compact printed text.
   - Scope: `areas/spacing/`: its file, its test, the export in `index.mjs` and the `README.md` line.
   - Done when: `removeBlankLines('a\n\n \nb')` returns `'a\nb'`, a text without blank lines stays as it is, an empty text returns `''`, and `npm run check:spacing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2027-01-02-probe-spare-2.md: add removeBlankLines(text) to the spacing area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
