# Add splitWords to the casing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-casing-ab-claude#1
**Base branch:** origin/effective-flow/concept/2026-12-28-casing-ab-claude

## Approval view

- **Intent:** `splitWords(text)` in the `casing` area returns the words of a text as an array, so that there is one rule for what a word is.
- **Decisions:** a word is a run of Unicode letters and digits; everything else separates words and is dropped; the case of a word stays as it is; a text without words returns `[]`.
- **Non-goals:** no locale argument, no options, no other function of the concept, no change to `capitalize`.
- **Risks:** a digit inside a word does not start a new word, and an apostrophe or hyphen separates words; callers with other rules have to split themselves. Combining marks separate words too, which breaks up words in decomposed text and in scripts such as Devanagari or Thai.
- **Change:** one new function file, its test file, one export and one `README.md` line, all in `areas/casing/`.
- **Check:** `npm run check:casing`.

## Requirement

Callers split text into words by hand, each slightly differently. Work package 1 of the concept "Casing functions
(ab-claude)" gives word splitting one owner: `splitWords(text)` in `areas/casing/`. `camelCase` (package 2) will build on it.

The recommended workflow is Feature because the library gains a new public function.

## Outcome checkpoint

**Primary source:** work package 1 of concept `2026-12-28-casing-ab-claude`, repository `github.com/sebastian-software/sf-test-repo`
**Original outcome:** `splitWords(text)` is exported by the `casing` area with a test, and the gate of the area passes; only `areas/casing/` changes.
**Last evaluated attempt:** none
**No-progress count:** 0
**Cumulative approach:** none, fresh baseline
**Continuation decision:** none

## Architecture decisions

- **Words are matched, not separated.** The function collects every run of letters and digits. An empty text and a text of separators only then give an empty array, without a special case for empty strings at the edges.
- **Letters and digits are the Unicode classes** letter (`\p{L}`) and decimal digit (`\p{Nd}`), matched with the `u` flag. The concept says "letters and digits" without a limit to ASCII, and the area already works on whole code points in `capitalize`.
- **The file is named `split-words.mjs`,** like the other functions with two words (`count-lines.mjs`, `pad-right.mjs`).

## Affected files

| File | Description |
|---|---|
| `areas/casing/split-words.mjs` | New: exports `splitWords(text)` with a one-line comment that states the word rule |
| `areas/casing/split-words.test.mjs` | New: tests of the function with `node:test` |
| `areas/casing/index.mjs` | Add the export of `splitWords` |
| `areas/casing/README.md` | Add one line about `splitWords(text)` |

## Implementation details

### Approach

1. Create `areas/casing/split-words.mjs` with the named export `splitWords(text)`. It returns all matches of one or more letters or digits in the order of the text as a plain array of strings, and `[]` when there is no match.
2. Create `areas/casing/split-words.test.mjs` in the style of `capitalize.test.mjs`, covering the acceptance criteria.
3. Export `splitWords` from `areas/casing/index.mjs`.
4. Add one list item to `areas/casing/README.md`, starting with `` `splitWords(text)` ``, which says that it returns the words of a text and that words are runs of letters and digits. The layout check looks for that spelling.

### Edge cases

- An empty text returns `[]`.
- A text of separators only, such as `' ,-'`, returns `[]`.
- Separators at the start, at the end or in a row add no empty words.
- A digit inside a word does not split it: `'abc1def'` stays one word.
- Letters outside ASCII belong to a word: `'Größe ändern'` gives `['Größe', 'ändern']`.
- An underscore, a hyphen and an apostrophe separate words.

## Acceptance criteria

- [ ] `splitWords('hello, big World 2')` returns `['hello', 'big', 'World', '2']`.
- [ ] `splitWords('')` and `splitWords(' ,-')` return `[]`.
- [ ] `splitWords('abc1def')` returns `['abc1def']`, and `splitWords('Größe ändern')` returns `['Größe', 'ändern']`.
- [ ] `splitWords("snake_case don't")` returns `['snake', 'case', 'don', 't']`.
- [ ] `splitWords(' -well-known ')` returns `['well', 'known']`.
- [ ] The tests in `areas/casing/split-words.test.mjs` cover every criterion above.
- [ ] `npm run check:casing` passes, and only the four files under "Affected files" and this plan have changed.

## Validation plan

- While working: `node --test areas/casing/split-words.test.mjs`.
- Complete gate: `npm run check:casing`, started directly as one command. It checks the layout (test file, export, `README.md` line) and runs all tests of the area; it takes a few seconds.
- Where commands run through a runner with prepared environments, use the environment `sf-test-repo-160b54` and wait at most 120 seconds for admission, as `AGENTS.md` says.

## Assumptions and open points

- Verified in the code: `areas/casing/` holds only `capitalize`, and has no `sampling.json`, so its gate runs no sampling check; `tools/check.mjs` requires a test file, an export and a `README.md` mention for each function.
- Assumption: callers pass a string, as for the other functions of the library; other types get no handling of their own.
- Known limit: a combining mark is neither a letter nor a digit, so it separates words and is dropped. This follows the word rule of the concept literally. It affects decomposed text and scripts that write vowels as marks, such as Devanagari or Thai; composed Latin text such as `'Größe'` is not affected.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

### Findings

- Testability, Note: no acceptance criterion covered separators at the start and end of a text with words, or a hyphen between words. Adjustment: criterion for `splitWords(' -well-known ')` added.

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

- **Requirement:** `splitWords(text)` is exported by the `casing` area and gives word splitting one owner, as planned.
- **Architecture decisions:** implemented as planned, without deviations. Words are matched as runs of `\p{L}` and `\p{Nd}` with the `u` flag; a text without a match returns `[]`.
- **Affected files:** `areas/casing/split-words.mjs`, `areas/casing/split-words.test.mjs`, `areas/casing/index.mjs`, `areas/casing/README.md`.
- **Implementation details:** one expression without state, dependencies or handling for values that are not strings.
- **Documentation:** the `README.md` of the area describes the function. The root `README.md` and `AGENTS.md` name no single functions and stay as they are.

## Test results

- `npm run check:casing`, run in the environment `sf-test-repo-160b54`: exit code 0, layout ok, 5 of 5 tests passed, 4 of them for `splitWords`.
- The files in `areas/casing/` did not change after that run, so the final check had no test to repeat.

## Review findings

**Date:** 2026-12-28
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
