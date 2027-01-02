# Upper case check (probe spare-1)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** Callers find out with one function whether a text holds an upper-case character.
- **First version:** 1 work package, one function with its test: `hasUpperCase(text)` in `casing`.
- **Non-goals:** No change to existing functions. No options.
- **Decisions:** the function stands alone and imports no other one.
- **Risks:** None known beyond ordinary implementation errors.
- **Checks:** `npm run check:casing`.

## Problem and motivation

Callers compare texts by hand to find upper-case characters.

## Target users and use cases

- Developers who work with texts of this library: check an identifier.

## Solution sketch

One small function beside the existing ones in `areas/casing/`.

## Scope

### In scope (first version)

- Tell whether at least one character changes when it is lower-cased.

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

1. `hasUpperCase(text)`
   - Goal: an identifier check in one call.
   - Scope: `areas/casing/`: its file, its test, the export in `index.mjs` and the `README.md` line.
   - Done when: `hasUpperCase('aB')` returns `true`, `hasUpperCase('a1')` returns `false`, an empty text returns `false`, and `npm run check:casing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2027-01-02-probe-spare-1.md: add hasUpperCase(text) to the casing area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
