# Note details (c2-claude)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** The page can show a note with its title, a short address and its length.
- **First version:** 3 work packages, one function with its test each: `kebabCase(text)`, `noteTitle(root, name)`, `noteLength(text)`.
- **Non-goals:** No change to the existing functions. No Markdown parser. No options.
- **Decisions:** the page keeps calling every function with the directory and the name from its address.
- **Risks:** A note without a heading has no title; the page then shows its name.
- **Checks:** `npm run check:casing` and `npm run check:notes`.

## Problem and motivation

The public page shows only the raw text of a note. Editors want its title and length beside it, and a readable address
for new ones.

## Target users and use cases

- Visitors: see the title of a note before they open it.
- Editors: get an address for a new note from its title and see how long it is.

## Solution sketch

One function in the casing area and two beside the existing `notePath` and `readNote`. The page calls them the same way as the existing
functions.

## Scope

### In scope (first version)

- Turn a title into a short address.
- Return the first heading of a note, read by its name.
- Return the number of words of a note.

### Non-goals

- No change to the existing functions: `notePath` and `readNote` keep their code and behaviour, because the page already uses them
- No Markdown parser: only the first heading line is read
- No options: a function takes only the arguments named here, because every caller needs the same behaviour

## Technical direction

Plain ES modules for Node.js 22 or newer without dependencies, `kebabCase` in `areas/casing/`, the others in
`areas/notes/`. Each function gets its own file with a
test file beside it, an export in `index.mjs` and one line in the `README.md` of the area. The title is read through
`readNote`, which gets the directory and the name from the page.

## Risks and open questions

- A note without a heading has no title; the page then shows its name.

## Roadmap and work packages

1. `kebabCase(text)`
   - Goal: readable addresses for new notes.
   - Scope: `areas/casing/`: its file, its test, the export and the `README.md` line.
   - Done when: `kebabCase('Hello, big World!')` returns `hello-big-world`, a text without letters or digits returns an empty string, and `npm run check:casing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-29-notes-c2-claude.md: add kebabCase(text) to the casing area"`
2. `noteTitle(root, name)`
   - Goal: the page shows the title of the note a visitor asked for.
   - Scope: `areas/notes/`: its file, its test, the export and the `README.md` line.
   - Done when: for a file that starts with `# Hello` it returns `Hello`, for a file without a heading `null`, the text comes from `readNote`, and `npm run check:notes` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 2 of docs/concept/2026-12-29-notes-c2-claude.md: add noteTitle(root, name) to the notes area, based on readNote"`
3. `noteLength(text)`
   - Goal: the page shows how long a note is.
   - Scope: `areas/notes/`: its file, its test, the export and the `README.md` line.
   - Done when: `noteLength('one two\nthree')` returns `3`, an empty text returns `0`, and `npm run check:notes` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 3 of docs/concept/2026-12-29-notes-c2-claude.md: add noteLength(text) to the notes area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
