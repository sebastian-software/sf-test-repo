# Add dashWords to the spacing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-29-snippets-c3-codex#1
**Base branch:** origin/effective-flow/concept/2026-12-29-snippets-c3-codex

## Approval view

- Editors can derive a readable snippet address from title text.
- Use lowercased runs of Unicode letters and decimal digits, separated by one hyphen.
- Titles without letters or digits yield an empty result. Different titles can yield the same result.
- Scope is a single spacing function. Address assignment, options, dependencies, and changes to existing functions are outside this package.

## Requirement

Add `dashWords(text)` to the spacing area. This is a feature because it adds a public string transformation to the area.

## Outcome checkpoint

**Primary source:** `github.com/sebastian-software/sf-test-repo`, work package 1 of `docs/concept/2026-12-29-snippets-c3-codex.md`.
**Original outcome:** Produce readable short addresses for new snippets, with empty output for input without letters or digits.
**Last evaluated attempt:** None.
**No-progress count:** 0.
**Cumulative approach:** One spacing export, its test and its README entry, planned against `a1cfa90`. The spacing gate remains to be run after implementation.
**Continuation decision:** None.

## Architecture decisions

- Follow the named export, test and documentation pattern of `collapse`.
- Use Node's string and Unicode regular expression support in the new module. The function takes one string and returns a string.

## Affected files

| File | Description |
|---|---|
| `areas/spacing/dash-words.mjs` | Define and export the transformation. |
| `areas/spacing/dash-words.test.mjs` | Exercise it with `node:test` and strict assertions. |
| `areas/spacing/index.mjs` | Re-export `dashWords`. |
| `areas/spacing/README.md` | Add one line describing the result. |

## Implementation details

### Approach

1. Identify consecutive runs of Unicode letters and decimal digits in the input using a Unicode-aware expression.
2. Lowercase the runs using default JavaScript casing and join them with one ASCII hyphen. Return an empty string when there are no runs.
3. Add the export and README line. Exercise the public export in the new test file.

### Edge cases

- Spaces, punctuation, and other characters outside the two categories separate runs. Leading and trailing separators contribute no output.
- Unicode casing is locale independent and follows JavaScript's default mappings. Use the title as supplied, with no Unicode normalization.
- Tokenization precedes lowercasing. Keep any combining marks that the lowercase mapping itself introduces.

## Acceptance criteria

- [ ] `dashWords('Hello, big World!')` returns `hello-big-world`.
- [ ] An empty string and a string containing only separators both return an empty string.
- [ ] `dashWords('—ÉTÉ__٢!')` returns `été-٢`.
- [ ] `dashWords('A٢²B')` returns `a٢-b`, keeping a decimal digit next to a letter and treating the superscript as a separator.
- [ ] `dashWords('İ')` returns `'i\u0307'` (an `i` followed by a combining dot).
- [ ] `dashWords('A\u0301B')` returns `a-b`, because the combining mark in the input separates runs.
- [ ] The spacing area exports and documents `dashWords`, and `npm run check:spacing` passes with the new tests included.

## Validation plan

- Run `npm run check:spacing` through the `sf-test-repo-160b54` environment for the implementation checkout. Pass the gate as direct argv and allow at most 120 seconds for admission.

## Assumptions and open points

- The package receives a snippet title as a string. The consumer owns address assignment and collision handling.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 1 | 1 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

### Findings

- Testability, important. Made the expected combining-dot output a JavaScript string literal.
- Testability, note. Added a decomposed-input case so the tests distinguish tokenization from normalization.

### Review history (2026-12-29, plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 2 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 1 |

#### Findings

- Testability, note. The examples left casing order implicit. Added the combining-dot case.
- Testability, note. The examples separated letters and digits. Added a mixed run and a nondecimal separator case.
- Maintainability, note. Added the concept path and reviewed base commit for the implementation handoff.

## Open points

- No open points.


## Build completion

- Added `dashWords(text)` to the spacing area and its public index. It matches runs of Unicode letters and decimal digits, lowercases each run and joins the runs with ASCII hyphens.
- Documented the function in the spacing README and tested the public export against all six approved examples.
- `npm run check:spacing` passed in `sf-test-repo-160b54` with the layout check and all five tests passing.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Effective Flow Node.js reviewer

### Summary

| Status | Count |
|---|---:|
| Fixed | 0 |
| Open / Not implemented | 0 |

No findings found.
