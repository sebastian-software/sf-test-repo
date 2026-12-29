# Add titleFor to the casing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-casing-ab-claude#5
**Base branch:** origin/effective-flow/concept/2026-12-28-casing-ab-claude

## Approval view

- **Intent:** `titleFor(text, locale)` in the `casing` area returns a text with the first letter of every word in upper case by the rules of the given locale, so that headings in languages with rules of their own, such as Turkish, come out right.
- **Decisions:** the words come from `splitWords` and the upper case from `upperFor`; only the first character of each word changes, so a word that starts with a digit, such as `2nd`, stays as it is; all other letters, spaces and punctuation stay as they are, too; an empty text returns an empty string.
- **Non-goals:** no options, no lower-casing of the other letters, no exceptions for short words such as "of", no change to existing functions.
- **Risks:** an apostrophe separates words by the shared word rule, so `don't` becomes `Don'T`; by the same rule a separate combining mark separates words, so `école` typed with one becomes `ÉCole`; a Greek first letter usually loses its accent, because `upperFor` drops it; an invalid language tag makes the runtime throw a `RangeError` as soon as the text has a word.
- **Change:** one new function file, its test file, one export and one `README.md` line, all in `areas/casing/`.
- **Check:** `npm run check:casing`.

## Requirement

Headings need a capital at the start of every word, and the fixed Unicode mapping gives the wrong one in some languages:
the Turkish `izmir ilk` must become `İzmir İlk`, not `Izmir Ilk`. Work package 5 of the concept "Casing functions
(ab-claude)" adds `titleFor(text, locale)` to `areas/casing/`, which upper-cases the first letter of every word by the
rules of a given locale. It depends on work package 4: the upper case comes from `upperFor`, which is already in the area.

The recommended workflow is Feature because the library gains a new public function.

## Outcome checkpoint

**Primary source:** work package 5 of concept `2026-12-28-casing-ab-claude`, repository `github.com/sebastian-software/sf-test-repo`
**Original outcome:** `titleFor(text, locale)` is exported by the `casing` area with a test, and the gate of the area passes; only `areas/casing/` changes.
**Last evaluated attempt:** none
**No-progress count:** 0
**Cumulative approach:** none, fresh baseline
**Continuation decision:** none

## Architecture decisions

- **Words come from `splitWords`.** The concept gives word splitting one owner, and functions that need words use it. `titleFor` has no word pattern of its own.
- **Upper case comes from `upperFor`.** Each first character goes to `upperFor` with the locale unchanged. `capitalize` does not fit, because it uses the fixed mapping.
- **Only first characters change.** The concept asks for the first letter of every word in upper case and names no other change. So the text between the words and the rest of each word stay as they are, and the words are not joined again with a separator of the function's own.
- **Each word is found again in the text.** `splitWords` returns the words without their positions. The function walks through them in order and looks for each one from the end of the previous word. Only separators lie in between, so the first match is always the right one, also for repeated words.
- **The first character is a whole Unicode character,** as in `capitalize`, not half of a surrogate pair.
- **The file is named `title-for.mjs`,** like the other functions with two words.

## Affected files

| File | Description |
|---|---|
| `areas/casing/title-for.mjs` | New: exports `titleFor(text, locale)` with a one-line comment that states the rule |
| `areas/casing/title-for.test.mjs` | New: tests of the function with `node:test` |
| `areas/casing/index.mjs` | Add the export of `titleFor` |
| `areas/casing/README.md` | Add one line about `titleFor(text, locale)` |

## Implementation details

### Approach

1. Create `areas/casing/title-for.mjs` with the named export `titleFor(text, locale)`. It imports `splitWords` and `upperFor` from their files, not from `index.mjs`, as `camel-case.mjs` does.
2. For each word, copy the text since the previous word unchanged, then the first character through `upperFor`, then the rest of the word unchanged. After the last word, copy what is left of the text.
3. Create `areas/casing/title-for.test.mjs` in the style of `upper-for.test.mjs`, covering the acceptance criteria.
4. Export `titleFor` from `areas/casing/index.mjs` between `swapCase` and `upperFor`, which keeps the exports in alphabetical order.
5. Add one list item at the same place in `areas/casing/README.md`, starting with `` `titleFor(text, locale)` ``, which says that it upper-cases the first character of every word by the rules of the given locale and leaves everything else as it is. The layout check looks for the function name followed by an opening parenthesis.

### Edge cases

- An empty text, or one without words, comes back unchanged. No character reaches `upperFor` then, so not even an invalid language tag throws.
- Spaces and punctuation stay: `'  hello,  big-World! '` with `en` gives `'  Hello,  Big-World! '`.
- Upper-case letters inside a word stay: `'hELLO'` with `en` gives `HELLO`.
- A word that starts with a digit stays as it is, because only its first character goes to `upperFor` and the letter after a digit does not start a new word: `'2nd place'` with `en` gives `2nd Place`.
- One letter can become two: `'ßa'` with `de` gives `SSa`.
- An apostrophe separates words: `"don't"` with `en` gives `Don'T`.
- Repeated words and words contained in later ones are each found at their own place: `'a a ab'` with `en` gives `A A Ab`.

## Acceptance criteria

- [ ] `titleFor('izmir ilk', 'tr')` returns `İzmir İlk`, and `titleFor('izmir ilk', 'en')` returns `Izmir Ilk`.
- [ ] `titleFor('', 'tr')` and `titleFor('', 'x')` return an empty string, and `titleFor(' ,-', 'tr')` returns `' ,-'`.
- [ ] `titleFor('  hello,  big-World! ', 'en')` returns `'  Hello,  Big-World! '`.
- [ ] `titleFor('hELLO', 'en')` returns `HELLO`, and `titleFor('2nd place', 'en')` returns `2nd Place`.
- [ ] `titleFor("don't", 'en')` returns `Don'T`, and `titleFor('a a ab', 'en')` returns `A A Ab`.
- [ ] `titleFor('ßa', 'de')` returns `SSa`, and `titleFor('𐐨𐐨', 'en')` returns `𐐀𐐨`.
- [ ] `titleFor('άνθρωπος', 'el')` returns `Ανθρωπος`.
- [ ] `titleFor('izmir', 'x')` throws a `RangeError`, because `x` is no valid language tag.
- [ ] `areas/casing/title-for.mjs` takes the words from `splitWords` and the upper case from `upperFor`, and has no case mapping or word pattern of its own.
- [ ] The tests in `areas/casing/title-for.test.mjs` cover every return value and the error above.
- [ ] `npm run check:casing` passes, and only the four files under "Affected files" and this plan have changed.

## Validation plan

- While working: `node --test areas/casing/title-for.test.mjs`.
- Complete gate: `npm run check:casing`, started directly as one command. It checks the layout (test file, export, `README.md` line) and runs all tests of the area; it takes a few seconds.
- Where commands run through a runner with prepared environments, use the environment `sf-test-repo-160b54` and wait at most 120 seconds for admission, as `AGENTS.md` says.

## Assumptions and open points

- Verified in the code: the layout check requires a test file, an export and a `README.md` entry for each function; `areas/casing/` has no `sampling.json`, so its gate runs no sampling check.
- Verified with Node.js 26 and the existing `splitWords` and `upperFor`: the planned approach returns every value and throws the error named under "Acceptance criteria".
- Known limit: `upperFor` sees only the first character, so rules that depend on neighboring characters do not apply. In Greek the first letter usually loses its accent, even if it was a capital already: `'άνθρωπος'` with `el` gives `Ανθρωπος`. Only `ή` keeps it. In Dutch `'ijs'` gives `Ijs`. `upperFor` also gives the upper-case form, not the title-case form that a few letters have, so the Croatian single character `ǆ` becomes `Ǆ`, not `ǅ`, and a Georgian word starts with a letter of the capital script. The concept asks for the first letter and for `upperFor`, so the function adds no rules of its own.
- Known limit: `splitWords` counts a separate combining mark as a separator, so a letter after such a mark starts a new word: `école` typed as `e` with a separate accent gives `ÉCole`. This follows from the shared word rule and does not affect composed letters such as `é`.
- Assumption: callers pass a string and a valid language tag, as for `upperFor`; other values get no handling of their own.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 1 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

### Findings

- **Error cases, Note:** for words that start with a digit, the plan gave a wrong reason, and the planned `README.md` line spoke of the first letter although only the first character changes. Incorporated: the reason is corrected, the `README.md` line says "first character", and the approval view names the case.

### Review history (2026-12-29, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 2 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

#### Findings

- **Error cases, Note:** the plan said that every Greek first letter loses its accent, but `ή` keeps it. Incorporated: the risk and the known limit now say "usually", and the limit names the exception.
- **Error cases, Note:** the approval view did not name the effect of separate combining marks, and the known limit gave no example. Incorporated: both now show `ÉCole`. No criterion was added, because the behavior belongs to the word rule of `splitWords`.

## Open points

- No open points.

## Build completion

- **Requirement:** `titleFor(text, locale)` is exported by the `casing` area and upper-cases the first character of every word by the rules of the given locale, as planned.
- **Architecture decisions:** implemented as planned, without deviations. The words come from `splitWords`, the upper case from `upperFor`, and each word is found again in the text from the end of the previous one.
- **Affected files:** `areas/casing/title-for.mjs`, `areas/casing/title-for.test.mjs`, `areas/casing/index.mjs`, `areas/casing/README.md`.
- **Implementation details:** one loop over the words that copies everything between and after the first characters unchanged. There are no options, no dependencies and no error handling of its own.
- **Documentation:** the `README.md` of the area describes the function. The root `README.md` and `AGENTS.md` name no single functions and stay as they are.

## Test results

- `npm run check:casing`, run in the environment `sf-test-repo-160b54`: exit code 0, layout ok, 37 of 37 tests passed, 14 of them for `titleFor`. They cover every return value and the error of the acceptance criteria.
- The files in `areas/casing/` did not change after that run, so the final check had no test to repeat.

## Review findings

**Date:** 2026-12-29
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
