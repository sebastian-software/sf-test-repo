# Add swapCase to the casing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-casing-ab-claude#3
**Base branch:** origin/effective-flow/concept/2026-12-28-casing-ab-claude

## Approval view

- **Intent:** `swapCase(text)` in the `casing` area swaps upper and lower case of every letter, so that a text typed with the wrong case can be undone.
- **Decisions:** every character is judged on its own; an upper-case letter becomes lower case, a lower-case letter becomes upper case, and everything without a case stays as it is; an empty text returns an empty string.
- **Non-goals:** no locale argument, no options, no other function of the concept, no change to existing functions.
- **Risks:** swapping twice does not always give the original text, because a few letters have a longer counterpart (`ß` becomes `SS`, which swaps back to `ss`) or share one with another letter (`ς` and `σ` both become `Σ`).
- **Change:** one new function file, its test file, one export and one `README.md` line, all in `areas/casing/`.
- **Check:** `npm run check:casing`.

## Requirement

A text typed with the wrong case, for example with caps lock on, has to be retyped or repaired by hand. Work package 3
of the concept "Casing functions (ab-claude)" adds `swapCase(text)` to `areas/casing/`, which swaps upper and lower case
of every letter. The package depends on no other package.

The recommended workflow is Feature because the library gains a new public function.

## Outcome checkpoint

**Primary source:** work package 3 of concept `2026-12-28-casing-ab-claude`, repository `github.com/sebastian-software/sf-test-repo`
**Original outcome:** `swapCase(text)` is exported by the `casing` area with a test, and the gate of the area passes; only `areas/casing/` changes.
**Last evaluated attempt:** none
**No-progress count:** 0
**Cumulative approach:** none, fresh baseline
**Continuation decision:** none

## Architecture decisions

- **Character by character.** The function walks the text by code points, as `capitalize` does, so that letters outside the basic plane are not torn apart. It needs no words and does not use `splitWords`.
- **Fixed Unicode mapping.** Only `toUpperCase` and `toLowerCase` are used, as the concept demands. A character that differs from its lower-case form is lower-cased; every other character is upper-cased, which leaves characters without a case unchanged. This needs no letter pattern of its own.
- **The file is named `swap-case.mjs`,** like the other functions with two words.

## Affected files

| File | Description |
|---|---|
| `areas/casing/swap-case.mjs` | New: exports `swapCase(text)` with a one-line comment that states the rule |
| `areas/casing/swap-case.test.mjs` | New: tests of the function with `node:test` |
| `areas/casing/index.mjs` | Add the export of `swapCase` |
| `areas/casing/README.md` | Add one line about `swapCase(text)` |

## Implementation details

### Approach

1. Create `areas/casing/swap-case.mjs` with the named export `swapCase(text)`, which maps each code point by the rule above and joins the results.
2. Create `areas/casing/swap-case.test.mjs` in the style of `split-words.test.mjs`, covering the acceptance criteria.
3. Export `swapCase` from `areas/casing/index.mjs`, after `splitWords`, which keeps the exports in alphabetical order.
4. Add one list item to the end of the list in `areas/casing/README.md`, starting with `` `swapCase(text)` ``, which says that it swaps upper and lower case of every letter. The layout check looks for that spelling.

### Edge cases

- An empty text returns an empty string without a special case.
- Digits, spaces and punctuation stay as they are: `"Don't, 2 OK!"` gives `dON'T, 2 ok!`.
- Letters outside ASCII follow the same rule: `'Äpfel'` gives `äPFEL`.
- Letters outside the basic plane are swapped as whole characters: `'𐐀𐐨'` (Deseret) gives `𐐨𐐀`.
- `ß` has no single upper-case letter in the fixed mapping: `'Straße'` gives `sTRASSE`.

## Acceptance criteria

- [ ] `swapCase('Hello 1')` returns `hELLO 1`.
- [ ] `swapCase('')` returns an empty string.
- [ ] `swapCase("Don't, 2 OK!")` returns `dON'T, 2 ok!`.
- [ ] `swapCase('Äpfel')` returns `äPFEL`, and `swapCase('Straße')` returns `sTRASSE`.
- [ ] `swapCase('𐐀𐐨')` returns `𐐨𐐀`.
- [ ] The tests in `areas/casing/swap-case.test.mjs` cover every return value above.
- [ ] `npm run check:casing` passes, and only the four files under "Affected files" and this plan have changed.

## Validation plan

- While working: `node --test areas/casing/swap-case.test.mjs`.
- Complete gate: `npm run check:casing`, started directly as one command. It checks the layout (test file, export, `README.md` line) and runs all tests of the area; it takes a few seconds.
- Where commands run through a runner with prepared environments, use the environment `sf-test-repo-160b54` and wait at most 120 seconds for admission, as `AGENTS.md` says.

## Assumptions and open points

- Verified in the code: `capitalize` walks the text by code points; the layout check requires a test file, an export and a `README.md` entry for each function; `areas/casing/` has no `sampling.json`, so its gate runs no sampling check.
- Assumption: callers pass a string, as for the other functions of the library; other types get no handling of their own.
- Known limit: because each character is mapped alone, a capital sigma at the end of a Greek word becomes `σ`, not `ς`. Handling word ends would add a rule the concept does not ask for.
- Known limit: letters with a longer counterpart, such as `ß`, change the length of the text and do not swap back; letters that share a counterpart with another letter, such as `ς` or `ı`, do not swap back either. The concept demands the fixed mapping, so there is no special handling.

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

### Review history (2026-12-28, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

#### Findings

- No findings.

## Open points

- No open points.

## Build completion

- **Requirement:** `swapCase(text)` is exported by the `casing` area and swaps upper and lower case of every letter, as planned.
- **Architecture decisions:** implemented as planned, without deviations. The text is walked by code points; a character that differs from its lower-case form is lower-cased, every other character is upper-cased.
- **Affected files:** `areas/casing/swap-case.mjs`, `areas/casing/swap-case.test.mjs`, `areas/casing/index.mjs`, `areas/casing/README.md`.
- **Implementation details:** one expression without state, dependencies, a letter pattern of its own or handling for values that are not strings.
- **Documentation:** the `README.md` of the area describes the function. The root `README.md` and `AGENTS.md` name no single functions and stay as they are.

## Test results

- `npm run check:casing`, run in the environment `sf-test-repo-160b54`: exit code 0, layout ok, 15 of 15 tests passed, 5 of them for `swapCase`. They cover every return value of the acceptance criteria.
- The files in `areas/casing/` did not change after that run, so the final check had no test to repeat.

## Review findings

**Date:** 2026-12-28
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
