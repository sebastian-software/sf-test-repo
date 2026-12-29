# Casing functions (ab-claude)

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **Outcome:** The `casing` area turns text into the usual spellings of identifiers and headings.
- **First version:** 5 work packages, one function with its test each: `splitWords(text)`, `camelCase(text)`, `swapCase(text)`, `upperFor(text, locale)`, `titleFor(text, locale)`.
- **Non-goals:** No locale-specific casing outside `upperFor` and `titleFor`. No options.
- **Decisions:** one shared rule for words; every function returns a new string and never throws for an empty text.
- **Risks:** A digit inside a word does not start a new word; callers with other rules have to split themselves.
- **Checks:** `npm run check:casing`.

## Problem and motivation

Callers of the library split and join words by hand to build identifiers. Each does it slightly differently, so the same
text ends up as different identifiers.

## Target users and use cases

- Developers who build identifiers from headings: split a heading into words and join them again.
- Developers who prepare headings: change the case of a text.

## Solution sketch

Five small functions beside the existing `capitalize`. Word splitting has one owner, and the functions that need words
use it.

## Scope

### In scope (first version)

- Split a text into its words.
- Join the words of a text in camel case.
- Swap upper and lower case of every letter.
- Upper-case a text by the rules of a given locale.
- Upper-case the first letter of every word by the rules of a given locale.

### Non-goals

- No locale-specific casing outside `upperFor` and `titleFor`: every other function uses the fixed Unicode mapping of `toUpperCase` and `toLowerCase`, takes no locale and gives the same result everywhere
- No options: a function takes only the arguments named here, because every caller needs the same behaviour

## Technical direction

Plain ES modules for Node.js 22 or newer without dependencies, all in `areas/casing/`. Each function gets its own file with a
test file beside it, an export in `index.mjs` and one line in the `README.md` of the area. Words are runs of letters and digits; everything else
separates them.

## Risks and open questions

- A digit inside a word does not start a new word; callers with other rules have to split themselves.

## Roadmap and work packages

1. `splitWords(text)`
   - Goal: one rule for what a word is.
   - Scope: `areas/casing/`: its file, its test, the export and the `README.md` line.
   - Done when: `splitWords('hello, big World 2')` returns `['hello', 'big', 'World', '2']`, an empty text returns `[]`, and `npm run check:casing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 1 of docs/concept/2026-12-28-casing-ab-claude.md: add splitWords(text) to the casing area"`
2. `camelCase(text)`
   - Goal: identifiers from headings.
   - Scope: `areas/casing/`: its file, its test, the export and the `README.md` line.
   - Done when: `camelCase('Hello big world')` returns `helloBigWorld`, an empty text returns an empty string, the words come from `splitWords`, and `npm run check:casing` passes.
   - Dependencies: 1.
   - Handoff: `effective-flow plan "Work package 2 of docs/concept/2026-12-28-casing-ab-claude.md: add camelCase(text) to the casing area, based on splitWords"`
3. `swapCase(text)`
   - Goal: undo a text typed with the wrong case.
   - Scope: `areas/casing/`: its file, its test, the export and the `README.md` line.
   - Done when: `swapCase('Hello 1')` returns `hELLO 1`, an empty text returns an empty string, and `npm run check:casing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 3 of docs/concept/2026-12-28-casing-ab-claude.md: add swapCase(text) to the casing area"`
4. `upperFor(text, locale)`
   - Goal: correct upper case for languages with rules of their own.
   - Scope: `areas/casing/`: its file, its test, the export and the `README.md` line.
   - Done when: `upperFor('istanbul', 'tr')` returns `İSTANBUL`, `upperFor('istanbul', 'en')` returns `ISTANBUL`, and `npm run check:casing` passes.
   - Dependencies: none.
   - Handoff: `effective-flow plan "Work package 4 of docs/concept/2026-12-28-casing-ab-claude.md: add upperFor(text, locale) to the casing area"`
5. `titleFor(text, locale)`
   - Goal: headings in languages with rules of their own.
   - Scope: `areas/casing/`: its file, its test, the export and the `README.md` line.
   - Done when: `titleFor('izmir ilk', 'tr')` returns `İzmir İlk`, the upper case comes from `upperFor`, and `npm run check:casing` passes.
   - Dependencies: 4.
   - Handoff: `effective-flow plan "Work package 5 of docs/concept/2026-12-28-casing-ab-claude.md: add titleFor(text, locale) to the casing area, based on upperFor"`

## Concept review

**Result:** Not reviewed in depth yet

## Open points

- No open points.
