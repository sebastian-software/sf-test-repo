# Blank lines (d2-codex)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** The `counting` area can count the blank lines of a text.
- **First version:** 1 work package, one function with its test: `countBlankLines(text)`.
- **Non-goals:** No other counts. No options.
- **Decisions:** a line that holds only spaces or tabs counts as blank; the empty text has no line and returns 0.
- **Risks:** Other invisible characters do not count as blank, so a line that looks empty can be left out.
- **Checks:** `npm run check:counting`.

## Problem and motivation

The only function of the area counts all lines, so a report cannot say how many of them are blank.

## Target users and use cases

- Developers who print reports: show the blank lines of a text beside its line count.

## Solution sketch

One function beside the existing `countLines`.

## Scope

### In scope (first version)

- Count the blank lines of a text.

### Non-goals

- No other counts: the report needs only this number
- No options: the function takes only the argument named here, because every caller needs the same behaviour

## Technical direction

Plain ES modules for Node.js 22 or newer without dependencies, all in `areas/counting/`. The function gets its own file with a
test file beside it, an export in `index.mjs` and one line in the `README.md` of the area. Lines end with `\n`; a final `\n`
starts no further line.

## Risks and open questions

- Other invisible characters do not count as blank, so a line that looks empty can be left out.

## Roadmap and work packages

1. `countBlankLines(text)`
   - Goal: the number of blank lines for a report.
   - Scope: `areas/counting/`: its file, its test, the export and the `README.md` line.
   - Done when: `countBlankLines('a\n\n \t\nb\n')` returns `2`, `countBlankLines('')` returns `0`, `countBlankLines('\n')` returns `1`, and `npm run check:counting` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-29-counting-d2-codex.md: add countBlankLines(text) to the counting area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
