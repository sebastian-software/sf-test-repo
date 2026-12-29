# Add upperFor to the casing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-casing-ab-claude#4
**Base branch:** origin/effective-flow/concept/2026-12-28-casing-ab-claude

## Approval view

- **Intent:** `upperFor(text, locale)` in the `casing` area returns a text in upper case by the rules of the given locale, so that languages with rules of their own, such as Turkish, come out right.
- **Decisions:** the runtime's own locale mapping (`toLocaleUpperCase`) does the work; the locale is a language tag such as `tr` or `en` and is passed on unchanged; an empty text returns an empty string.
- **Non-goals:** no options, no list of languages of its own, no `titleFor` (work package 5), no change to existing functions.
- **Risks:** an invalid language tag makes the runtime throw a `RangeError`, whatever the text is; a left-out locale falls back to the locale of the machine.
- **Change:** one new function file, its test file, one export and one `README.md` line, all in `areas/casing/`.
- **Check:** `npm run check:casing`.

## Requirement

The fixed Unicode mapping of `toUpperCase` gives wrong results in languages with rules of their own: the Turkish
`istanbul` becomes `ISTANBUL` instead of `İSTANBUL`. Work package 4 of the concept "Casing functions (ab-claude)" adds
`upperFor(text, locale)` to `areas/casing/`, which upper-cases a text by the rules of a given locale. The package depends
on no other package; work package 5 (`titleFor`) will take its upper case from this function.

The recommended workflow is Feature because the library gains a new public function.

## Outcome checkpoint

**Primary source:** work package 4 of concept `2026-12-28-casing-ab-claude`, repository `github.com/sebastian-software/sf-test-repo`
**Original outcome:** `upperFor(text, locale)` is exported by the `casing` area with a test, and the gate of the area passes; only `areas/casing/` changes.
**Last evaluated attempt:** none
**No-progress count:** 0
**Cumulative approach:** none, fresh baseline
**Continuation decision:** none

## Architecture decisions

- **The runtime's locale mapping.** The function returns `text.toLocaleUpperCase(locale)`. The language rules come with Node.js, so the library needs neither a dependency nor a table of its own.
- **The whole text at once.** The text is not split into characters or words, because some locale rules depend on neighboring characters. In Greek, `'Μάιος'` gives `ΜΑΪΟΣ` as a whole, but `ΜΑΙΟΣ` character by character.
- **No handling of its own for the locale.** The function neither checks nor replaces the locale. A default or a fallback would be behavior the concept does not name. So a left-out locale gives the result of the machine's own locale, and an invalid language tag gives the runtime's `RangeError`.
- **The file is named `upper-for.mjs`,** like the other functions with two words.

## Affected files

| File | Description |
|---|---|
| `areas/casing/upper-for.mjs` | New: exports `upperFor(text, locale)` with a one-line comment that states the rule |
| `areas/casing/upper-for.test.mjs` | New: tests of the function with `node:test` |
| `areas/casing/index.mjs` | Add the export of `upperFor` |
| `areas/casing/README.md` | Add one line about `upperFor(text, locale)` |

## Implementation details

### Approach

1. Create `areas/casing/upper-for.mjs` with the named export `upperFor(text, locale)`, which returns the text upper-cased by the runtime for that locale.
2. Create `areas/casing/upper-for.test.mjs` in the style of `swap-case.test.mjs`, covering the acceptance criteria.
3. Export `upperFor` from `areas/casing/index.mjs`, after `swapCase`, which keeps the exports in alphabetical order.
4. Add one list item to the end of the list in `areas/casing/README.md`, starting with `` `upperFor(text, locale)` ``, which says that it upper-cases a text by the rules of the given locale, a language tag such as `tr`. The layout check looks for the function name followed by an opening parenthesis.

### Edge cases

- An empty text returns an empty string without a special case.
- The dotless `ı` becomes `I` in Turkish, as in the fixed mapping: `'ırmak'` gives `IRMAK`.
- Greek drops the accent and marks the separated vowel: `'Μάιος'` with `el` gives `ΜΑΪΟΣ`.
- Digits, spaces and punctuation stay as they are: `'Hello 1!'` with `en` gives `HELLO 1!`.
- A locale without rules of its own gives the fixed Unicode mapping: `'straße'` with `de` gives `STRASSE`.

## Acceptance criteria

- [ ] `upperFor('istanbul', 'tr')` returns `İSTANBUL`.
- [ ] `upperFor('istanbul', 'en')` returns `ISTANBUL`.
- [ ] `upperFor('ırmak', 'tr')` returns `IRMAK`.
- [ ] `upperFor('Μάιος', 'el')` returns `ΜΑΪΟΣ`.
- [ ] `upperFor('', 'tr')` returns an empty string.
- [ ] `upperFor('Hello 1!', 'en')` returns `HELLO 1!`, and `upperFor('straße', 'de')` returns `STRASSE`.
- [ ] `upperFor('istanbul', 'x')` throws a `RangeError`, because `x` is no valid language tag.
- [ ] The tests in `areas/casing/upper-for.test.mjs` cover every return value and the error above.
- [ ] `npm run check:casing` passes, and only the four files under "Affected files" and this plan have changed.

## Validation plan

- While working: `node --test areas/casing/upper-for.test.mjs`.
- Complete gate: `npm run check:casing`, started directly as one command. It checks the layout (test file, export, `README.md` line) and runs all tests of the area; it takes a few seconds.
- Where commands run through a runner with prepared environments, use the environment `sf-test-repo-160b54` and wait at most 120 seconds for admission, as `AGENTS.md` says.

## Assumptions and open points

- Verified in the code: the layout check requires a test file, an export and a `README.md` entry for each function; `areas/casing/` has no `sampling.json`, so its gate runs no sampling check.
- Verified with Node.js 26: the runtime returns every value and throws the error named under "Acceptance criteria".
- Assumption: the Node.js in use carries the full language data, as the official builds do. A build without it would fail the Turkish and Greek tests, so the gate shows it.
- Assumption: callers pass a string and a valid language tag, as the other functions of the library expect a string; other values get no handling of their own. The concept's rule that no function throws for an empty text is about the text: an empty text with a valid locale never throws, while an invalid tag is an error of the caller for every text.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

### Findings

- No findings.

### Review history (2026-12-29, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

#### Findings

- **Testability, Note:** the plan passes an invalid language tag on to the runtime on purpose, but no criterion covered the resulting error. Incorporated: a criterion and a test for the `RangeError`, with a text that is not empty.

## Open points

- No open points.

## Build completion

- **Requirement:** `upperFor(text, locale)` is exported by the `casing` area and upper-cases a text by the rules of the given locale, as planned.
- **Architecture decisions:** implemented as planned, without deviations. The whole text goes to `toLocaleUpperCase` at once, and the locale is passed on unchecked.
- **Affected files:** `areas/casing/upper-for.mjs`, `areas/casing/upper-for.test.mjs`, `areas/casing/index.mjs`, `areas/casing/README.md`.
- **Implementation details:** one expression without state, dependencies, a default locale or error handling of its own.
- **Documentation:** the `README.md` of the area describes the function. The root `README.md` and `AGENTS.md` name no single functions and stay as they are.

## Test results

- `npm run check:casing`, run in the environment `sf-test-repo-160b54`: exit code 0, layout ok, 23 of 23 tests passed, 8 of them for `upperFor`. They cover every return value and the error of the acceptance criteria.
- The files in `areas/casing/` did not change after that run, so the final check had no test to repeat.

## Review findings

**Date:** 2026-12-29
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
