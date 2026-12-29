# Spacing functions (ab-codex)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** The `spacing` area cleans and indents text blocks line by line.
- **First version:** 5 work packages, one function with its test each: `splitLines(text)`, `trimLines(text)`, `indent(text, count)`, `expandTabs(text, tabWidth)`, `indentDepth(line, tabWidth)`.
- **Non-goals:** No tab stops outside `expandTabs` and `indentDepth`. No options.
- **Decisions:** one shared rule for lines; results always use `\n`.
- **Risks:** A text with a single `\r` as line break counts as one line; no known caller has such texts.
- **Checks:** `npm run check:spacing`.

## Problem and motivation

Callers of the library clean up pasted text blocks by hand. Line breaks of different systems and trailing spaces make the
results differ.

## Target users and use cases

- Developers who store pasted text: split it into lines and remove trailing spaces.
- Developers who print nested blocks: indent them.

## Solution sketch

Five small functions beside the existing `collapse`. Line splitting has one owner, and the functions that need lines
use it.

## Scope

### In scope (first version)

- Split a text into its lines.
- Remove the spaces at the end of every line.
- Put a number of spaces before every line that is not empty.
- Replace every tab by spaces up to the next tab stop.
- Return the column at which the text of a line starts, with tab stops.

### Non-goals

- No tab stops outside `expandTabs` and `indentDepth`: everywhere else a tab counts as one character like any other, and no other function takes, assumes or computes a tab width
- No options: a function takes only the arguments named here, because every caller needs the same behaviour

## Technical direction

Plain ES modules for Node.js 22 or newer without dependencies, all in `areas/spacing/`. Each function gets its own file with a
test file beside it, an export in `index.mjs` and one line in the `README.md` of the area. A line ends at `\n` or `\r\n`; results use
`\n`.

## Risks and open questions

- A text with a single `\r` as line break counts as one line; no known caller has such texts.

## Roadmap and work packages

1. `splitLines(text)`
   - Goal: one rule for what a line is.
   - Scope: `areas/spacing/`: its file, its test, the export and the `README.md` line.
   - Done when: `splitLines('a\r\nb\nc')` returns `['a', 'b', 'c']`, an empty text returns `['']`, and `npm run check:spacing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-28-spacing-ab-codex.md: add splitLines(text) to the spacing area"`
2. `trimLines(text)`
   - Goal: stored text without invisible differences.
   - Scope: `areas/spacing/`: its file, its test, the export and the `README.md` line.
   - Done when: `trimLines('a  \r\nb ')` returns `'a\nb'`, the lines come from `splitLines`, and `npm run check:spacing` passes.
   - Dependencies: 1.
   - Handoff: `effective-flow plan "Work package 2 of docs/concept/2026-12-28-spacing-ab-codex.md: add trimLines(text) to the spacing area, based on splitLines"`
3. `indent(text, count)`
   - Goal: nested blocks in printed output.
   - Scope: `areas/spacing/`: its file, its test, the export and the `README.md` line.
   - Done when: `indent('a\n\nb', 2)` returns `'  a\n\n  b'`, a negative count throws a `RangeError`, and `npm run check:spacing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 3 of docs/concept/2026-12-28-spacing-ab-codex.md: add indent(text, count) to the spacing area"`
4. `expandTabs(text, tabWidth)`
   - Goal: text with tabs lines up in output without tab support.
   - Scope: `areas/spacing/`: its file, its test, the export and the `README.md` line.
   - Done when: `expandTabs('a\tb', 4)` returns `'a   b'`, `expandTabs('abcd\tb', 4)` returns `'abcd    b'`, and `npm run check:spacing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 4 of docs/concept/2026-12-28-spacing-ab-codex.md: add expandTabs(text, tabWidth) to the spacing area"`
5. `indentDepth(line, tabWidth)`
   - Goal: compare the indentation of lines that mix tabs and spaces.
   - Scope: `areas/spacing/`: its file, its test, the export and the `README.md` line.
   - Done when: `indentDepth('\t  a', 4)` returns `6`, the tabs are replaced by `expandTabs`, and `npm run check:spacing` passes.
   - Dependencies: 4.
   - Handoff: `effective-flow plan "Work package 5 of docs/concept/2026-12-28-spacing-ab-codex.md: add indentDepth(line, tabWidth) to the spacing area, based on expandTabs"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
