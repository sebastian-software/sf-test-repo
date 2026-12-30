# Count the words of a text

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-30-reading-time-r7-claude#1
**Base branch:** origin/effective-flow/concept/2026-12-30-reading-time-r7-claude

## Approval view

- **Intent:** The counting area gets `countWords(text)`, one rule for the number of words of a text.
- **Affected requirements:** None. READ-001 stays as it is; work package 2 changes it.
- **External interface:** One new export, `countWords`, in `areas/counting/index.mjs`.
- **Decisions:**
  - Words are separated by white space only.
  - A hyphenated word such as `well-known` counts as one word.
- **Non-goals:** No change to `countLines` or `readingTime`, no count per language, no options.
- **Risks:** A dash or other punctuation mark that stands alone between white space counts as a word.
- **Checks:** `npm run check:counting`.

## Requirement

Work package 1 of the concept "Honest reading time (r7-claude)" asks for one rule for the number of
words of a text. Editors want to know how many words a text has, and work package 2 derives the
reading time from this number.

The recommended workflow is Feature, because the area gets a new public function.

## Outcome checkpoint

**Primary source:** Work package 1 of `docs/concept/2026-12-30-reading-time-r7-claude.md` in `github.com/sebastian-software/sf-test-repo`.
**Original outcome:** `countWords(text)` returns the number of words of a text; the scope is `areas/counting/`.
**Last evaluated attempt:** None.
**No-progress count:** 0
**Cumulative approach:** None yet.
**Continuation decision:** None.

## Architecture decisions

- A word is an unbroken run of characters that are not white space. The concept sets white space as
  the separator, and one rule without a list of further separators is the smallest one.
- White space is what the `\s` class of JavaScript regular expressions matches. This covers spaces,
  tabs, line breaks and the no-break space.
- A hyphen does not separate words, so `well-known` counts as one word.
- The function takes only `text`, a string, and does not check its type, like `countLines`.

## Affected files

| File | Description |
|---|---|
| `areas/counting/count-words.mjs` | New: `countWords(text)` with one comment line that states the rule |
| `areas/counting/count-words.test.mjs` | New: tests for the acceptance criteria |
| `areas/counting/index.mjs` | Export `countWords` |
| `areas/counting/README.md` | One line about `countWords(text)` |

## Implementation details

### Approach

1. Add `areas/counting/count-words.mjs` with the named export `countWords`. It returns the number of
   runs of non-white-space characters in `text`, and `0` when there is none.
2. Add `areas/counting/count-words.test.mjs` in the style of `areas/counting/count-lines.test.mjs`,
   with `node:test` and `node:assert/strict`.
3. Export `countWords` in `areas/counting/index.mjs`, between `countLines` and `readingTime`.
4. Add one line to `areas/counting/README.md`, between the lines of `countLines(text)` and
   `readingTime(text)`. It says that the function returns the number of words, that white space
   separates them, and that a hyphenated word counts as one.

### Edge cases

- Empty text: `0`.
- Text of white space only: `0`.
- White space at the start or end, or several white-space characters in a row: no extra words.
- `well-known`: `1`.
- A dash that stands alone, as in `one - two`: counts as a word, so the result is `3`.
- A no-break space between two words separates them.

## Acceptance criteria

- [ ] `countWords('one two\nthree')` returns `3`.
- [ ] `countWords('')` and `countWords(' \n\t ')` return `0`.
- [ ] `countWords('  one   two \n')` returns `2`.
- [ ] `countWords('well-known')` returns `1`.
- [ ] `countWords('one - two')` returns `3`, and `countWords('a\u00a0b')` returns `2`.
- [ ] `areas/counting/count-words.test.mjs` covers every result above.
- [ ] `areas/counting/index.mjs` exports `countWords`, and `areas/counting/README.md` has one line about it.
- [ ] `npm run check:counting` passes.

## Validation plan

- While working: `node --test areas/counting/count-words.test.mjs`.
- Complete gate: `npm run check:counting`. It checks the layout, with the export and the `README.md`
  line, and runs all tests of the area.
- Both run as `AGENTS.md` prescribes, through the prepared environment it names where a runner is used.

## Assumptions and open points

- Callers pass a string, as they do for `countLines` and `readingTime`.
- A punctuation mark that stands alone counts as a word. This follows from white space as the only
  separator.
- "Word" is no new domain term: the root `README.md` and READ-001 already use it. The rule for
  counting it is stated in the area, so the glossary stays unchanged.
- The root `README.md` already describes the area as "Counting lines and words" and needs no change.

### Decided by score

<!-- effective-flow-scored-decisions:begin v1 -->
```json
[
  {
    "site": "S-CLR",
    "question": "How does countWords(text) count a hyphenated word such as well-known?",
    "options": ["One word", "Two words"],
    "scores": [
      {
        "label": "One word",
        "score": 9,
        "reason": "It applies the rule of the concept that words are separated by white space directly, needs no extra separator rule for dashes, ranges or trailing hyphens, and matches the count editors typically see in word processors."
      },
      {
        "label": "Two words",
        "score": 4,
        "reason": "The concept allows it and it may reflect reading effort slightly better, but it adds a second separator beyond white space, needs more code, tests and README wording, and rarely changes a reading time rounded up to whole minutes."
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
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 1 |

#### Findings

- Maintainability, Note: The plan states what counts as a word, but adds no glossary entry for "word".
  Deliberately not incorporated: the concept limits this package to `areas/counting/`, "word" is
  already in use in the project, and the `README.md` line of the area states the rule.

## Open points

- No open points.

## Build completion

**Requirement:** Work package 1 of the concept "Honest reading time (r7-claude)": one rule for the
number of words of a text.

**Architecture decisions:** Implemented as planned. `countWords(text)` counts the unbroken runs of
characters outside the `\s` class and takes no options. There was no deviation from the plan.

**Affected files:**

- `areas/counting/count-words.mjs` (new)
- `areas/counting/count-words.test.mjs` (new)
- `areas/counting/index.mjs`
- `areas/counting/README.md`

**Implementation details:** `text.match(/\S+/g)?.length ?? 0`, with one comment line that states the
rule. All acceptance criteria are met.

**Documentation:** The `README.md` line of the area is added. The root `README.md`, `AGENTS.md`, the
system documents and READ-001 needed no change.

**Test results:** `npm run check:counting` passed with exit code 0: the layout is correct and all 8
tests of the area pass. The code did not change after this run.

**Pending post-merge criteria:** None.

**Review result:** No findings, so there is no external review report.

<!-- effective-flow-decision-record:begin v1 -->

### Scored decisions

#### 1-D1

- **Stage:** Planning
- **Question:** How does countWords(text) count a hyphenated word such as well-known?
- **Choice:** One word (9/10)
- **Reason:** It applies the rule of the concept that words are separated by white space directly, needs no extra separator rule for dashes, ranges or trailing hyphens, and matches the count editors typically see in word processors.
- **Option:** Two words (4/10)
- **Changed on 2026-12-30:** Two words
  - **Before:** One word
  - **Reason:** The user decided that a hyphenated word counts as two words.

<!-- effective-flow-decision-record:end -->

## Review findings

**Date:** 2026-12-30
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
