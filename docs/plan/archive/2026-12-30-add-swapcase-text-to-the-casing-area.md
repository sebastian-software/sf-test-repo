# Add swapCase(text) to the casing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-30-labels-p8-claude#1
**Base branch:** origin/effective-flow/concept/2026-12-30-labels-p8-claude

## Approval view

- **Intent:** callers can show the opposite case of a label with a new function `swapCase(text)` in the `casing` area.
- **Change:** one new function file with its test file, one export in `index.mjs` and one line in the `README.md` of the area.
- **Non-goals:** no change to existing functions, no options, no other work package of the concept.
- **Decisions:** the function works on Unicode code points, stands alone and imports nothing.
- **Risks:** none beyond ordinary implementation errors. A few letters have no single counterpart, so the result can be longer than the input, for example `ß` becomes `SS`. Another package adds lines at the same place of two files, so a small merge conflict is possible; both lines are kept.

## Requirement

Work package 1 of the concept "Label functions (p8-claude)": show the opposite case of a label. `swapCase(text)` turns
every upper-case letter into lower case and every lower-case letter into upper case. Characters without
a case counterpart stay as they are.

The recommended workflow is Feature, because the package adds a new public function and changes no existing behavior.

## Outcome checkpoint

**Primary source:** work package 1 of the concept `2026-12-30-labels-p8-claude`
**Original outcome:** `swapCase(text)` is available from the `casing` area and `npm run check:casing` passes
**Last evaluated attempt:** none
**No-progress count:** 0
**Cumulative approach:** none
**Continuation decision:** none

## Architecture decisions

- `swapCase` gets its own file and imports no other function, as the concept decides for every function.
- The text is processed by Unicode code point, as in `capitalize`, so characters outside the Basic Multilingual Plane stay intact.
- The case conversion uses the built-in, locale-independent `toUpperCase` and `toLowerCase`; `capitalize` uses `toUpperCase` in the same way.

## Affected files

| File | Description |
|---|---|
| `areas/casing/swap-case.mjs` | new file with the exported function `swapCase(text)` |
| `areas/casing/swap-case.test.mjs` | new file with the tests of the function |
| `areas/casing/index.mjs` | additional export of `swapCase` |
| `areas/casing/README.md` | additional line about `swapCase(text)` |

## Implementation details

### Approach

1. Create `areas/casing/swap-case.mjs` with a one-line comment above the function, in the style of `capitalize.mjs`. The function goes through the code points of `text`: one that equals its own upper-case form is replaced by its lower-case form, every other one by its upper-case form. The results are joined without a separator.
2. Create `areas/casing/swap-case.test.mjs` with `node:test` and `node:assert/strict`, in the style of `capitalize.test.mjs`. It covers the cases named under "Acceptance criteria".
3. Add the export of `swapCase` to `areas/casing/index.mjs` below the existing one.
4. Add one list line to `areas/casing/README.md` below the existing one. It starts with the function name and its argument in backticks, because the layout check looks for that form.

### Edge cases

- Empty text: the result is an empty text.
- Digits, white space, punctuation and other characters without a case counterpart: they stay as they are.
- Letters outside ASCII, for example `é`: they change their case like ASCII letters.
- Letters outside the Basic Multilingual Plane, for example `𐐀` (U+10400): they change to their counterpart `𐐨` (U+10428) and are not split into surrogates.
- Letters without a single counterpart: the built-in conversion decides, so `ß` becomes `SS`. Swapping twice therefore does not always return the original text.
- Greek `Σ` at the end of a word: it becomes `σ`, not the final form `ς`, because each code point is converted on its own.

## Acceptance criteria

- [ ] `swapCase('aBc 1')` returns `'AbC 1'`.
- [ ] `swapCase('')` returns `''`.
- [ ] `swapCase('éÀ')` returns `'Éà'`, and `swapCase('𐐀')` returns `'𐐨'`.
- [ ] `swapCase('ß')` returns `'SS'`.
- [ ] `swapCase('ΟΔΟΣ')` returns `'οδοσ'`.
- [ ] Each of these results has an assertion in `areas/casing/swap-case.test.mjs`.
- [ ] `index.mjs` exports `swapCase`, and the area's `README.md` has one line about `swapCase(text)`.
- [ ] `npm run check:casing` passes.

## Validation plan

- During the work: `node --test areas/casing/swap-case.test.mjs`.
- Complete gate of the change: `npm run check:casing`, started directly as `AGENTS.md` prescribes. It checks the layout and runs all tests of the area.

## Assumptions and open points

- Assumption: `text` is a string. `capitalize` does not check its argument either, and the concept names no check.
- Assumption: another work package of the concept also adds an export and a `README.md` line to the `casing` area. The two changes are independent and either order works. Both add lines at the same place of `index.mjs` and `README.md`, so the second merge may conflict there; keeping both lines resolves it.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 1 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 1 |

### Findings

- **Architecture, Note:** the requirement said that every other character stays, but the rule also changes cased characters that are not letters, such as `Ⅰ`. Adjustment: the requirement and the edge case now speak of characters without a case counterpart.
- **Testability, Note:** the edge case for a final `Σ` had no acceptance criterion. Adjustment: criterion added.
- **Maintainability, Note:** the approval view did not name the possible merge conflict with another package. Adjustment: added to the risks.

### Review history (2026-12-30, plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 1 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

#### Findings

- **Error cases, Note:** the plan did not say that converting each code point on its own ignores the word context of a final `Σ`. Adjustment: added as an edge case.

## Open points

- No open points.

## Build completion

**Requirement:** implemented as planned. `swapCase(text)` is available from the `casing` area.

**Architecture decisions:** unchanged from the plan. The function works code point by code point, stands alone and imports nothing.

**Affected files:** `areas/casing/swap-case.mjs`, `areas/casing/swap-case.test.mjs`, `areas/casing/index.mjs` and `areas/casing/README.md`.

**Implementation details:** `Array.from` splits the text into code points. One that equals its own upper-case form becomes its lower-case form, every other one its upper-case form.

**Test results:** `npm run check:casing` passed with exit code 0: layout ok, 7 of 7 tests passed, 6 of them new. Nothing changed in the function, its test, the export or the area's `README.md` after that run.

**Documentation:** the area's `README.md` has the new line. The root `README.md` and `AGENTS.md` needed no change, because neither lists single functions and the checks stayed the same.

**Pending post-merge criteria:** none.

<!-- effective-flow-decision-record:begin v1 -->

### Scored decisions

No scored decision is recorded for this package.

<!-- effective-flow-decision-record:end -->

## Review findings

**Date:** 2026-12-30
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
