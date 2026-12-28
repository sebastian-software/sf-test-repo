# Centered lines (d-codex)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** The `padding` area can center a line.
- **First version:** 1 work package, one function with its test each: `center(line, width)`.
- **Non-goals:** No fill characters. No options.
- **Decisions:** an odd remainder goes to the end of the line.
- **Risks:** Characters that a terminal shows two columns wide count as one, so such lines are off center.
- **Checks:** `npm run check:padding`.

## Problem and motivation

The only function of the area fills a line at its end, so headings in a terminal always stand on the left.

## Target users and use cases

- Developers who print reports: center a heading above a table.

## Solution sketch

One function beside the existing `padRight`.

## Scope

### In scope (first version)

- Put a line in the middle of a width.

### Non-goals

- No fill characters: only spaces are added, because every caller prints plain text
- No options: a function takes only the arguments named here, because every caller needs the same behaviour

## Technical direction

Plain ES modules for Node.js 22 or newer without dependencies, all in `areas/padding/`. Each function gets its own file with a
test file beside it, an export in `index.mjs` and one line in the `README.md` of the area. With an odd number of spaces the extra one goes to
the end.

## Risks and open questions

- Characters that a terminal shows two columns wide count as one, so such lines are off center.

## Roadmap and work packages

1. `center(line, width)`
   - Goal: centered headings.
   - Scope: `areas/padding/`: its file, its test, the export and the `README.md` line.
   - Done when: `center('ab', 5)` returns `' ab  '`, a line longer than the width stays as it is, a negative width throws a `RangeError`, and `npm run check:padding` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-28-padding-d-codex.md: add center(line, width) to the padding area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
