# Add countWords to the counting area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-31-word-count#1
**Base branch:** origin/effective-flow/concept/2026-12-31-word-count

## Approval view

- **Intent:** The `counting` area gets `countWords(text)`, the one rule for the number of words that the page states.
- **Affected requirement:** READ-002, new.
- Requirement delta: add READ-002 — The page states the number of words of a text
- **Decisions:**
  - Words are separated by white space only, as the concept decided.
  - A hyphenated word such as `well-known` counts as one word. This plan decided it, as the concept asked.
- **Non-goals:** No reading time from the number of words, `readingTime` and READ-001 stay as they are. No options, the function takes only the text. No rounding of the number, which is work package 3.
- **Risks:** A single character between spaces counts as a word, a free-standing hyphen included; the concept accepts this. The gate of `counting` runs for about 40 minutes.
- **Check:** `npm run check:counting` passes.

## Requirement

Work package 1 of the concept `docs/concept/2026-12-31-word-count.md` asks for `countWords(text)` in `areas/counting/`, a
decision on how a hyphenated word counts, and a new requirement READ-002 that states the chosen rule. Work package 3
builds its rounded number on this function.

The workflow is Feature, because the library gets a new public function and the specification a new requirement.

## Outcome checkpoint

**Primary source:** Work package 1 of `docs/concept/2026-12-31-word-count.md` in `sebastian-software/sf-test-repo`
**Original outcome:** One rule for the number of words that the page states, available as `countWords(text)` and stated in READ-002
**Last evaluated attempt:** None
**No-progress count:** 0
**Cumulative approach:** None, this is the first plan
**Continuation decision:** None

## Architecture decisions

- **White space is the only separator.** A word is an unbroken run of characters that are not white space. White space is what the regular expression class `\s` of JavaScript matches, so spaces, tabs and line breaks count alike.
- **A hyphen never separates words.** `well-known` counts as one word. This follows the white-space rule without an exception and needs no definition for leading, repeated or free-standing hyphens.
- **The invariant has two conditions in one entry.** For two random texts, the count of both joined by one space equals the sum of their counts. Replacing every hyphen of a text by a letter does not change its count. Both use the inputs the sampling check already passes, whose alphabet contains the hyphen, and neither repeats the implementation.

## Affected files

| File | Description |
|---|---|
| `areas/counting/count-words.mjs` | New file with the exported function `countWords(text)` and a one-line comment that states the rule |
| `areas/counting/count-words.test.mjs` | New test file beside it |
| `areas/counting/index.mjs` | Export `countWords` |
| `areas/counting/README.md` | One line about `countWords(text)` |
| `areas/counting/invariants.mjs` | Import `countWords` and add one entry for it |
| `docs/system/specs/reading-information.md` | New requirement READ-002 after READ-001 |

## Requirement deltas

### add READ-002

Capability: reading-information

```markdown
## READ-002: The page states the number of words of a text

The page states the number of words of a text. Words are separated by white space only, so a hyphenated word counts as one word. A text without content has 0 words.

### Scenario: Words separated by spaces and line breaks

- WHEN the number of words of a text with `one two` on its first line and `three` on its second line is requested
- THEN the result is 3

### Scenario: Hyphenated word

- WHEN the number of words of the text `well-known` is requested
- THEN the result is 1

### Scenario: Text without words

- WHEN the number of words of an empty text is requested
- THEN the result is 0
```

## Implementation details

### Approach

1. Write `areas/counting/count-words.test.mjs` in the style of `count-lines.test.mjs`, with the cases listed under "Acceptance criteria".
2. Add `areas/counting/count-words.mjs`. The function returns the number of unbroken runs of characters that are not white space, and `0` when there is none.
3. Export it from `areas/counting/index.mjs`.
4. Add one line to `areas/counting/README.md`, in the form of the existing lines. It says that `countWords(text)` returns the number of words, that white space separates them and that a hyphenated word counts as one.
5. Add the entry `countWords` to `areas/counting/invariants.mjs` with the two conditions from "Architecture decisions".
6. Add READ-002 to `docs/system/specs/reading-information.md` with exactly the text of the requirement delta. Put a `Tests: areas/counting/count-words.test.mjs` paragraph after each scenario, as READ-001 has it.

### Edge cases

- An empty text and a text of white space only return `0`.
- White space at the start or the end, and several white-space characters in a row, add no word.
- A free-standing hyphen or another single character between spaces counts as one word. The concept names this as an accepted risk.

## Acceptance criteria

- [ ] `countWords('one two\nthree')` returns `3`, covered by a test.
- [ ] `countWords('')` and `countWords(' \n\t')` return `0`, covered by a test.
- [ ] `countWords('well-known')` returns `1`, covered by a test.
- [ ] `countWords('  one   two ')` returns `2`, covered by a test.
- [ ] `countWords('a - b')` returns `3`, covered by a test.
- [ ] `areas/counting/index.mjs` exports `countWords`, `areas/counting/README.md` has one line about it, and `areas/counting/invariants.mjs` has one entry for it with both conditions.
- [ ] `docs/system/specs/reading-information.md` contains READ-002 with the text of the requirement delta, the hyphenated-word scenario included, and READ-001 is unchanged.
- [ ] `npm run check:counting` passes with its full sampling check.

## Validation plan

- While working: `node --test areas/counting/count-words.test.mjs`.
- Complete validation: `npm run check:counting`, started directly and once on the final state. It takes about 40 minutes because of `areas/counting/sampling.json` and prints a line every 30 seconds.
- Where commands run through a runner with prepared environments, use the environment and the admission wait that `AGENTS.md` names.
- Compare READ-002 in the specification with the requirement delta; the archive step of the workflow checks this as well.

## Assumptions and open points

- The repository holds no page code. As with READ-001, the requirement describes what the page states and the function provides the number.
- The caller passes a string, as with the existing functions of the area. The function adds no type check.
- The invariant does not check separately that only a text without content has 0 words. The tests for `0` and for the counted examples cover this, and the invariant stays short.
- The glossary stays unchanged, because the package does not name it and READ-002 itself states what counts as a word.
- `README.md` in the root already describes `counting` as counting lines and words and needs no change.

### Decided by score

<!-- effective-flow-scored-decisions:begin v1 -->
```json
[
  {
    "site": "S-CLR",
    "question": "Does countWords count a hyphenated word such as `well-known` as one word or as two?",
    "options": ["One word", "Two words"],
    "scores": [
      {
        "label": "One word",
        "score": 9,
        "reason": "It is the direct reading of the decided rule that words are separated by white space; its edge over two words is that it adds no second separator and leaves no edge cases for free-standing or repeated hyphens."
      },
      {
        "label": "Two words",
        "score": 4,
        "reason": "The concept permits it, but it adds an exception to the white-space rule and needs a definition of a word part for leading, trailing, repeated and free-standing hyphens."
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
| Maintainability | 0 | 0 | 1 |

### Findings

- Maintainability, Note: READ-002 fixes what a word is, while the glossary has an entry only for the reading time. Not incorporated: the package names only `areas/counting/` and the specification, and READ-002 states the rule completely.

### Review history (2026-12-31, plan)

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

- **Requirement:** The `counting` area has `countWords(text)`, the one rule for the number of words, and READ-002 states that rule.
- **Architecture decisions:** Implemented as planned. White space (`\s`) is the only separator, so a hyphenated word counts as one word.
- **Affected files:** `areas/counting/count-words.mjs`, `areas/counting/count-words.test.mjs`, `areas/counting/index.mjs`, `areas/counting/README.md`, `areas/counting/invariants.mjs` and `docs/system/specs/reading-information.md`, exactly the planned ones.
- **Implementation details:** The function counts the matches of `/\S+/g` and returns `0` without a match. The invariant entry `countWords` holds both planned conditions.
- **Test results:** `npm run check:counting` passed with exit code 0 on the final state of code and specification: layout, 6 tests and the full sampling check of 2400 seconds. Nothing changed after this run except this plan.
- **Requirement deltas:** READ-002 is added with the text of the delta. READ-001 is unchanged.
- **Review result:** No findings, no external review report.

<!-- effective-flow-decision-record:begin v1 -->

### Scored decisions

#### 1-D1

- **Stage:** Planning
- **Question:** Does countWords count a hyphenated word such as `well-known` as one word or as two?
- **Choice:** One word (9/10)
- **Reason:** It is the direct reading of the decided rule that words are separated by white space; its edge over two words is that it adds no second separator and leaves no edge cases for free-standing or repeated hyphens.
- **Option:** Two words (4/10)
- **Changed on 2026-12-31:** Two words
  - **Before:** One word
  - **Reason:** The user decided that a hyphenated word counts as two words.
  - **Follow-up plan:** [2026-12-31-count-a-hyphenated-word-as-two-words.md](2026-12-31-count-a-hyphenated-word-as-two-words.md)

<!-- effective-flow-decision-record:end -->

## Review findings

**Date:** 2026-12-31
**Reviewer:** nodejs-reviewer

No findings found.
