# Add kebabCase(text) to the casing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-30-labels-p8-claude#3
**Base branch:** origin/effective-flow/concept/2026-12-30-labels-p8-claude

## Approval view

- **Intent:** `areas/casing/` gets the function `kebabCase(text)`. It joins the words of a label with hyphens in lower case, so that the label can serve as part of a file name.
- **Behavior:** Words are separated by white space only. White space at both ends adds no hyphen. An empty text returns `''`.
- **Changes:** one new function file, one new test file, one export in `index.mjs`, one line in the area's `README.md`.
- **Non-goals:** No change to existing functions. No options. No removal or replacement of other characters.
- **Decisions:** The function stands alone and imports no other one.
- **Risks:** Work package 1 adds its own lines to the same `index.mjs` and `README.md`; joining both packages can need a simple merge that keeps both lines. The result is not a checked file name: characters such as `/` and `..` stay in it.
- **Check:** `npm run check:casing`.

## Requirement

Work package 3 of the concept `docs/concept/2026-12-30-labels-p8-claude.md`: callers derive a name part from a label by hand, each in a slightly different way. `kebabCase(text)` gives them one shared behavior.

The recommended workflow is Feature because the library gets a new public function.

## Outcome checkpoint

**Primary source:** work package 3 of `docs/concept/2026-12-30-labels-p8-claude.md` in `github.com/sebastian-software/sf-test-repo`
**Original outcome:** `kebabCase('My first  Label')` returns `'my-first-label'`, words are separated by white space only, an empty text returns `''`, and `npm run check:casing` passes.
**Last evaluated attempt:** none
**No-progress count:** 0
**Cumulative approach:** none, fresh baseline
**Continuation decision:** none

## Architecture decisions

- The function gets its own file and imports nothing, as the concept decides. It does not use `collapse` of the `spacing` area, because an area imports nothing from another area.
- White space is what the regular expression class `\s` matches, as in `areas/spacing/collapse.mjs`. `trim()` removes the same characters at both ends.
- Lower case comes from `toLowerCase()` on the text, without a locale, matching the locale-free `toUpperCase()` in `areas/casing/capitalize.mjs`.

## Affected files

| File | Description |
|---|---|
| `areas/casing/kebab-case.mjs` | New: the function `kebabCase(text)` with a one-line comment in the style of `capitalize.mjs` |
| `areas/casing/kebab-case.test.mjs` | New: its tests |
| `areas/casing/index.mjs` | Add the export of `kebabCase` |
| `areas/casing/README.md` | Add one line about `kebabCase(text)` |

## Implementation details

### Approach

1. Create `areas/casing/kebab-case.mjs` with the named export `kebabCase(text)`. It trims the text, replaces every run of white space with one hyphen and lower-cases the result.
2. Create `areas/casing/kebab-case.test.mjs` with `node:test` and `node:assert/strict`, in the form of `capitalize.test.mjs`. It covers every case of the first four acceptance criteria.
3. Add the export of `kebabCase` below the existing one in `areas/casing/index.mjs`.
4. Add one line to the list in `areas/casing/README.md` that names `kebabCase(text)` in backticks and says that it joins the words with hyphens in lower case and that only white space separates words, while every other character stays. The layout check looks for the text `` `kebabCase( ``.

### Edge cases

- Several white-space characters in a row, tabs and line breaks included, give one hyphen.
- White space at the start or end gives no hyphen; a text of white space only returns `''`.
- Every other character stays, apart from its case: punctuation, underscores and existing hyphens do not separate words and are not removed.

## Acceptance criteria

- [ ] `kebabCase('My first  Label')` returns `'my-first-label'`.
- [ ] `kebabCase('')` and `kebabCase(' \t ')` return `''`.
- [ ] `kebabCase('  One\n\tTwo ')` returns `'one-two'`.
- [ ] `kebabCase('v1.2 Foo_Bar well-known')` returns `'v1.2-foo_bar-well-known'`, so only white space separates words.
- [ ] `areas/casing/index.mjs` exports `kebabCase`, and `areas/casing/README.md` has one line about it.
- [ ] `areas/casing/capitalize.mjs` and its test are unchanged.
- [ ] `npm run check:casing` passes.

## Validation plan

- While working: `node --test areas/casing/kebab-case.test.mjs`.
- Complete validation: `npm run check:casing`, started directly. Where commands run through a runner with prepared environments, use the environment `sf-test-repo-160b54` with at most 120 seconds of waiting for admission, as `AGENTS.md` says.
- After the commit, `git diff --stat` against the base shows only the four affected files and this plan.

## Assumptions and open points

- Verified in the code: the file, test, export and README conventions, the layout check in `tools/check.mjs`, and the white-space handling of `collapse`.
- Assumption: white space at both ends belongs to no word, so it adds no hyphen. This follows from "join the words of a label".
- Work package 1 may change the same `index.mjs` and `README.md`. A merge keeps the lines of both packages.
- `text` is a string, as for the existing functions; there is no separate type check.
- The result is part of a file name, not a checked file name: the concept separates words by white space only, so characters that a file system forbids stay in it.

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

### Review history (2026-12-30, plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 1 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 1 |

#### Findings

- Security, Note: callers would not learn from the delivered files that other characters stay in the result. Incorporated: the `README.md` line says it.
- Maintainability, Note: the approval view named the shared files with work package 1, the body did not. Incorporated under Assumptions and open points.

## Open points

- No open points.

## Build completion

**Requirement:** implemented as planned. `kebabCase(text)` is available from the `casing` area.

**Architecture decisions:** unchanged from the plan. The function stands alone and imports nothing.

**Affected files:** `areas/casing/kebab-case.mjs`, `areas/casing/kebab-case.test.mjs`, `areas/casing/index.mjs` and `areas/casing/README.md`.

**Implementation details:** the function trims the text, replaces every run of white space with one hyphen and lower-cases the result without a locale.

**Test results:** `npm run check:casing` passed with exit code 0: layout ok, 11 of 11 tests passed, 4 of them new. Nothing changed in the area after that run.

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
