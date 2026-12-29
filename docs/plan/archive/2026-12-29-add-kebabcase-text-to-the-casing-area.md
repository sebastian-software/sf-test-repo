# Add kebabCase(text) to the casing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-29-notes-c3-claude#1
**Base branch:** origin/effective-flow/concept/2026-12-29-notes-c3-claude

## Approval view

- **Intent:** `areas/casing/` gets one new function, `kebabCase(text)`, that turns a title into a short readable address: `Hello, big World!` becomes `hello-big-world`.
- **Scope:** the function file, its test file, one export and one `README.md` line, all in `areas/casing/`.
- **Non-goals:** no change to existing functions, no options, no dependency, no change outside `areas/casing/`.
- **Decision:** letters and digits of every script, with their combining marks, are kept in lower case, so `Äpfel & Birnen` becomes `äpfel-birnen`. Everything else only separates words, also an apostrophe: `What's new` becomes `what-s-new`. An upper-case letter inside a word does not split it: `helloWorld` becomes `helloworld`.
- **Risks:** an address with characters outside ASCII is shown percent-encoded by some tools. Two titles that look the same but store an accented letter differently get different addresses.
- **Check:** `npm run check:casing` passes.

## Requirement

Work package 1 of the concept `docs/concept/2026-12-29-notes-c3-claude.md`: editors need a readable address for a new note, made from its title. The casing area therefore gets `kebabCase(text)`.

The package is done when `kebabCase('Hello, big World!')` returns `hello-big-world`, a text without letters or digits returns an empty string, and `npm run check:casing` passes.

The recommended workflow is Feature, because the package adds a new public function and changes no existing behavior.

## Outcome checkpoint

- **Primary source:** work package 1 of `docs/concept/2026-12-29-notes-c3-claude.md` in `sebastian-software/sf-test-repo`
- **Original outcome:** `kebabCase(text)` is available from the casing area, meets the three conditions of the package and leaves the existing functions as they are
- **Last evaluated attempt:** none
- **No-progress count:** 0
- **Cumulative approach:** none
- **Continuation decision:** none

## Architecture decisions

- `kebabCase` is a pure synchronous function with one argument in its own file, like `capitalize` in `areas/casing/capitalize.mjs`. This follows the layout in `AGENTS.md` and the concept's non-goal of options.
- A word starts with a letter or decimal digit of any script and continues with letters, decimal digits and combining marks. Requiring a letter or digit at the start keeps a text that holds only marks or punctuation empty.
- The function collects the words and joins them with single hyphens instead of replacing separators. That leaves no hyphen at the start or end and none doubled, without a further trimming step.

## Affected files

| File | Description |
|---|---|
| `areas/casing/kebab-case.mjs` | new: the function `kebabCase(text)` with a one-line comment in the style of `capitalize.mjs` |
| `areas/casing/kebab-case.test.mjs` | new: tests for the acceptance criteria and edge cases |
| `areas/casing/index.mjs` | one added export line for `kebabCase` |
| `areas/casing/README.md` | one added list line that describes `kebabCase(text)` |

## Implementation details

### Approach

1. Write `areas/casing/kebab-case.test.mjs` with `node:test` and `node:assert/strict`, in the form of `areas/casing/capitalize.test.mjs`, covering the acceptance criteria and the edge cases below. Run it once and see it fail because the function is missing.
2. Add `areas/casing/kebab-case.mjs`: lower-case the text with the locale-independent `toLowerCase()`, collect all words with one Unicode-aware regular expression, and join them with `-`. A text without a word gives an empty string.
3. Export `kebabCase` from `areas/casing/index.mjs` below the existing export.
4. Add one line to the list in `areas/casing/README.md`. It must contain the function name with its opening parenthesis directly after a backtick, because `tools/check.mjs` looks for exactly that.
5. Run the single test file while working, then the gate of the area.

### Edge cases

- Empty text, or only spaces and punctuation such as `--- !?`: returns an empty string.
- Separators at the start or end, or several in a row, as in `  a  b `: returns `a-b`.
- Digits as in `Top 10 tips`: returns `top-10-tips`.
- Letters outside ASCII as in `Äpfel & Birnen`: returns `äpfel-birnen`.
- Letters of another script as in `Привет, мир`: returns `привет-мир`.
- An apostrophe as in `What's new`: returns `what-s-new`.
- An upper-case letter inside a word as in `helloWorld`: returns `helloworld`.
- A letter followed by a separate combining mark stays one word: `'A\u0308pfel'` returns `'a\u0308pfel'`. The test writes the mark as an escape, because both spellings look the same in the source.
- A combining mark alone, `'\u0308'`: returns an empty string.

## Acceptance criteria

- [ ] `kebabCase('Hello, big World!')`, imported from `areas/casing/index.mjs`, returns `hello-big-world`.
- [ ] A text without letters or digits, including the empty text, returns an empty string.
- [ ] The tests in `areas/casing/kebab-case.test.mjs` cover both criteria above and every case under "Edge cases".
- [ ] The change touches only the four files under "Affected files" and the plan file, and `areas/casing/capitalize.mjs` is unchanged.
- [ ] `npm run check:casing` passes.

## Validation plan

- While working: `node --test areas/casing/kebab-case.test.mjs`.
- Complete gate: `npm run check:casing`. It checks the layout (test file, export, `README.md` line) and runs all tests of the area; the area has no sampling check.
- After the commit, `git diff --stat` against the base shows only the listed files and the plan file, and `git status --short` shows nothing.

## Assumptions and open points

- Verified in the code: the casing area holds only `capitalize`, nothing in the repository defines a similar function, and the gate reads its rules from `tools/check.mjs`.
- Assumption: a change from lower to upper case inside a word is no word boundary, as the edge case shows. The input is a title, not an identifier, and the concept names no such split.
- Assumption: an apostrophe separates like any other punctuation, as the edge case shows. The concept names no exception.
- Assumption: the function does not unify composed and decomposed spellings of the same letter. The concept does not ask for it.
- The caller passes a string, as with `capitalize`; the function adds no type check.

### Decided by score

<!-- effective-flow-scored-decisions:begin v1 -->
```json
[
  {
    "site": "S-CLR",
    "question": "Which characters does kebabCase keep as letters and digits when a title contains characters outside ASCII?",
    "options": ["Letters and digits of every script", "ASCII letters and digits only", "ASCII after removing accents"],
    "scores": [
      {
        "label": "Letters and digits of every script",
        "score": 8,
        "reason": "One Unicode-aware pattern keeps every title readable and returns an empty string only for texts truly without letters or digits, as the concept literally says; the trade-offs are percent-encoded addresses when copied and possible composed/decomposed mismatches in file names."
      },
      {
        "label": "ASCII letters and digits only",
        "score": 4,
        "reason": "It is the smallest change and gives plain addresses, but it mangles words and returns an empty string for a Cyrillic title that does contain letters, which misses the readable-address goal and the literal completion condition."
      },
      {
        "label": "ASCII after removing accents",
        "score": 6,
        "reason": "It gives readable, plain ASCII addresses for accented Latin titles with one extra normalisation step, but it still drops letters that do not decompose and returns an empty string for non-Latin titles, against the literal completion condition."
      }
    ]
  }
]
```
<!-- effective-flow-scored-decisions:end -->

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
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 0 |

### Findings

- Scope, Note: the approval view did not name the rule that an upper-case letter inside a word does not split it. Adjustment: its decision line now names the rule with an example.

### Review history (2026-12-29, plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 0 |

#### Findings

- Testability, Note: no case covered a script other than Latin, although the decision keeps every script. Adjustment: an edge case with a Cyrillic title was added.
- Scope, Note: the approval view named only one of the two accepted trade-offs. Adjustment: its risk line now also names different spellings of the same letter.

## Open points

- No open points.

## Build completion

- **Requirement:** `kebabCase(text)` is available from `areas/casing/index.mjs` and turns `Hello, big World!` into `hello-big-world`; a text without letters or digits gives an empty string.
- **Architecture decisions:** implemented as planned, without deviations. One Unicode-aware pattern collects the words of the lower-cased text, and single hyphens join them.
- **Affected files:** `areas/casing/kebab-case.mjs` and `areas/casing/kebab-case.test.mjs` are new; `areas/casing/index.mjs` and `areas/casing/README.md` each gained one line.
- **Implementation details:** the test file was written first and failed because of the missing export. It imports from `areas/casing/index.mjs`, so it also covers the export.
- **Test results:** `npm run check:casing` passed with exit code 0: layout ok, 5 tests passed. The code did not change after that run.
- **Documentation:** the area's `README.md` describes the function. The root `README.md` and `AGENTS.md` list no single functions and needed no change.
- **Pending post-merge criteria:** none.
- **Review result:** no findings, so there is no external review report.

## Review findings

**Date:** 2026-12-29
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
