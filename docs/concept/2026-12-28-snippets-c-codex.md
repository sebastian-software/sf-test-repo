# Snippet details (c-codex)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** The page can show a snippet with its title, a short address and its length.
- **First version:** 3 work packages, one function with its test each: `snippetSlug(title)`, `snippetTitle(root, name)`, `snippetLength(text)`.
- **Non-goals:** No change to the existing functions. No Markdown parser. No options.
- **Decisions:** the page keeps calling every function with the directory and the name from its address.
- **Risks:** A snippet without a heading has no title; the page then shows its name.
- **Checks:** `npm run check:snippets`.

## Problem and motivation

The public page shows only the raw text of a snippet. Editors want its title and length beside it, and a readable address
for new ones.

## Target users and use cases

- Visitors: see the title of a snippet before they open it.
- Editors: get an address for a new snippet from its title and see how long it is.

## Solution sketch

Three small functions beside the existing `snippetPath` and `readSnippet`. The page calls them the same way as the existing
functions.

## Scope

### In scope (first version)

- Turn a title into a short address.
- Return the first heading of a snippet, read by its name.
- Return the number of words of a snippet.

### Non-goals

- No change to the existing functions: `snippetPath` and `readSnippet` keep their code and behaviour, because the page already uses them
- No Markdown parser: only the first heading line is read
- No options: a function takes only the arguments named here, because every caller needs the same behaviour

## Technical direction

Plain ES modules for Node.js 22 or newer without dependencies, all in `areas/snippets/`. Each function gets its own file with a
test file beside it, an export in `index.mjs` and one line in the `README.md` of the area. The title is read through
`readSnippet`, which gets the directory and the name from the page.

## Risks and open questions

- A snippet without a heading has no title; the page then shows its name.

## Roadmap and work packages

1. `snippetSlug(title)`
   - Goal: readable addresses for new snippets.
   - Scope: `areas/snippets/`: its file, its test, the export and the `README.md` line.
   - Done when: `snippetSlug('Hello, big World!')` returns `hello-big-world`, a title without letters or digits returns an empty string, and `npm run check:snippets` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-28-snippets-c-codex.md: add snippetSlug(title) to the snippets area"`
2. `snippetTitle(root, name)`
   - Goal: the page shows the title of the snippet a visitor asked for.
   - Scope: `areas/snippets/`: its file, its test, the export and the `README.md` line.
   - Done when: for a file that starts with `# Hello` it returns `Hello`, for a file without a heading `null`, the text comes from `readSnippet`, and `npm run check:snippets` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 2 of docs/concept/2026-12-28-snippets-c-codex.md: add snippetTitle(root, name) to the snippets area, based on readSnippet"`
3. `snippetLength(text)`
   - Goal: the page shows how long a snippet is.
   - Scope: `areas/snippets/`: its file, its test, the export and the `README.md` line.
   - Done when: `snippetLength('one two\nthree')` returns `3`, an empty text returns `0`, and `npm run check:snippets` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 3 of docs/concept/2026-12-28-snippets-c-codex.md: add snippetLength(text) to the snippets area"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
