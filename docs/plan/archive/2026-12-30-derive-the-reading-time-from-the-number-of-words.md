# Derive the reading time from the number of words

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-30-reading-time-r7-claude#2
**Base branch:** origin/effective-flow/concept/2026-12-30-reading-time-r7-claude

## Approval view

- **Intent:** `readingTime(text)` follows from the number of words of a text instead of stating one minute for every text.
- **Affected requirements:** READ-001.
- Requirement delta: modify READ-001 — The reading time is stated in whole minutes
- **External interface:** No new export. `readingTime(text)` keeps its name and argument, but returns more than `1` for a text of more than 200 words.
- **Decisions:**
  - The reading speed is 200 words per minute, for every text.
  - The result is the number of words from `countWords` divided by 200, rounded up to whole minutes.
- **Non-goals:** No change to `countLines` or `countWords`, no reading time per language, no options.
- **Risks:** The reading speed is an average; single readers differ.
- **Checks:** `npm run check:counting`.

## Requirement

Work package 2 of the concept "Honest reading time (r7-claude)" asks that the stated reading time
follows from the length of the text. Today `readingTime` returns `1` for every text with content, so
visitors cannot tell a short note from a long article.

The recommended workflow is Feature, because the behavior that visitors see changes.

## Outcome checkpoint

**Primary source:** Work package 2 of `docs/concept/2026-12-30-reading-time-r7-claude.md` in `github.com/sebastian-software/sf-test-repo`.
**Original outcome:** `readingTime(text)` follows from the number of words of the text, and READ-001 states the chosen speed; the scope is `areas/counting/` and READ-001.
**Last evaluated attempt:** None.
**No-progress count:** 0
**Cumulative approach:** None yet.
**Continuation decision:** None.

## Architecture decisions

- The words come from `countWords` in `areas/counting/count-words.mjs`, so the area keeps one rule for
  the number of words. This builds on decision 1-D1: a hyphenated word counts as one word.
- The reading speed is 200 words per minute. It is one named constant inside
  `areas/counting/reading-time.mjs` and is not exported, because the concept wants no options.
- An empty text needs no case of its own: `countWords` returns `0`, and `0` divided by the speed and
  rounded up is `0`.

## Affected files

| File | Description |
|---|---|
| `areas/counting/reading-time.mjs` | Compute the result from `countWords` and the speed; update the comment |
| `areas/counting/reading-time.test.mjs` | Replace the test of the old rule with tests for the acceptance criteria |
| `areas/counting/README.md` | The `readingTime(text)` line names the speed and the rounding |
| `docs/system/specs/reading-information.md` | READ-001 changes as the requirement delta below says |

## Requirement deltas

### modify READ-001

Base: 95d1e31cf258187c971b794520053dd38f98d146d004cac5ddd07319964de7bb

```markdown
## READ-001: The reading time is stated in whole minutes

The page states the reading time of a text as its number of words divided by a reading speed of 200 words per minute, rounded up to whole minutes, and 0 minutes for a text without content.

### Scenario: Text with content

- WHEN the reading time of a text with 450 words is requested
- THEN the result is 3

### Scenario: Text without content

- WHEN the reading time of an empty text is requested
- THEN the result is 0
```

## Implementation details

### Approach

1. In `areas/counting/reading-time.mjs`, import `countWords` from `./count-words.mjs`, add the constant
   for 200 words per minute, and return the number of words divided by it, rounded up. Rewrite the
   comment line, which still describes the old rule.
2. In `areas/counting/reading-time.test.mjs`, replace the present test with tests for the results in
   the acceptance criteria. Build the longer texts by repeating a word.
3. In `areas/counting/README.md`, extend the `readingTime(text)` line: the reading time in whole
   minutes at 200 words per minute, rounded up.
4. Do not edit `docs/system/specs/reading-information.md` by hand. The implementing workflow applies
   the requirement delta when it archives this plan. The two scenarios keep their names, so their
   `Tests:` lines stay.

### Edge cases

- Empty text and text of white space only: `0`.
- 1 to 200 words: `1`.
- Exactly 200 or 600 words: `1` and `3`, without an extra minute.
- One word more than a full minute, such as 201 words: the next minute, `2`.

## Acceptance criteria

- [ ] `readingTime('')` and `readingTime(' \n\t ')` return `0`.
- [ ] `readingTime` returns `1` for a text of 1 word and of 200 words, and `2` for 201 words.
- [ ] `readingTime` returns `3` for a text of 450 words and of 600 words.
- [ ] `areas/counting/reading-time.mjs` takes the number of words from `countWords`.
- [ ] `areas/counting/reading-time.test.mjs` covers every result above.
- [ ] The `readingTime(text)` line in `areas/counting/README.md` names 200 words per minute and the rounding up.
- [ ] READ-001 in `docs/system/specs/reading-information.md` matches the requirement delta of this plan.
- [ ] `npm run check:counting` passes.

## Validation plan

- While working: `node --test areas/counting/reading-time.test.mjs`.
- Complete gate: `npm run check:counting`. It checks the layout and runs all tests of the area.
- Both run as `AGENTS.md` prescribes, through the prepared environment it names where a runner is used.
- READ-001: compare the changed requirement with the delta after the workflow applied it.

## Assumptions and open points

- Callers pass a string, as they do today.
- A punctuation mark that stands alone counts as a word, as `countWords` defines. The effect on a
  reading time in whole minutes is small.
- The glossary term "Reading time" already means whole minutes, so the glossary stays unchanged.
- `areas/counting/index.mjs` already exports `readingTime` and needs no change.

### Decided by score

<!-- effective-flow-scored-decisions:begin v1 -->
```json
[
  {
    "site": "S-CLR",
    "question": "Which reading speed does readingTime(text) use to turn the number of words into minutes?",
    "options": ["180 words per minute", "200 words per minute", "250 words per minute"],
    "scores": [
      {
        "label": "180 words per minute",
        "score": 5,
        "reason": "It is a cautious speed that suits demanding texts or slower readers, but it is well below typical adult silent reading of roughly 240 words per minute, and rounding up adds to the overstatement (600 words give 4 minutes), for the same size of change."
      },
      {
        "label": "200 words per minute",
        "score": 8,
        "reason": "It is a common round convention that is slightly cautious across mixed texts and languages, so visitors rarely need longer than stated, and it divides the existing 600-word scenario exactly into 3 minutes, which makes the rounding boundary easy to test at 600 and 601 words."
      },
      {
        "label": "250 words per minute",
        "score": 6,
        "reason": "It is close to the average for fluent adult readers of English and rounding up offsets some of its optimism, but as the single speed for every text and language it understates the time for slower readers and denser texts, for the same size of change."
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
| Maintainability | 0 | 0 | 0 |

#### Findings

- No findings.

## Open points

- No open points.

## Build completion

**Requirement:** Work package 2 of the concept "Honest reading time (r7-claude)": the stated reading
time follows from the length of the text.

**Architecture decisions:** Implemented as planned, on top of decision 1-D1. `readingTime(text)` takes
the number of words from `countWords`; the speed is one constant that is not exported. There was no
deviation from the plan.

**Affected files:**

- `areas/counting/reading-time.mjs`
- `areas/counting/reading-time.test.mjs`
- `areas/counting/README.md`
- `docs/system/specs/reading-information.md` (READ-001, through the requirement delta)

**Implementation details:** `Math.ceil(countWords(text) / WORDS_PER_MINUTE)` with a speed of 200. An
empty text needs no case of its own.

**Documentation:** The `readingTime(text)` line in the `README.md` of the area names the speed and the
rounding. The root `README.md`, `AGENTS.md`, the glossary and the architecture overview needed no change.

**Test results:** `npm run check:counting` passed with exit code 0: the layout is correct and all 11
tests of the area pass. The code did not change after this run.

**Review result:** No findings, so there is no external review report.

<!-- effective-flow-decision-record:begin v1 -->

### Scored decisions

#### 2-D1

- **Stage:** Planning
- **Question:** Which reading speed does readingTime(text) use to turn the number of words into minutes?
- **Choice:** 200 words per minute (8/10)
- **Reason:** It is a common round convention that is slightly cautious across mixed texts and languages, so visitors rarely need longer than stated, and it divides the existing 600-word scenario exactly into 3 minutes, which makes the rounding boundary easy to test at 600 and 601 words.
- **Option:** 250 words per minute (6/10)
- **Option:** 180 words per minute (5/10)
- **Changed on 2026-12-30:** 250 words per minute
  - **Before:** 200 words per minute
  - **Reason:** The user decided that the reading speed is 250 words per minute.
  - **Follow-up plan:** [2026-12-30-set-the-reading-speed-to-250-words-per-minute.md](2026-12-30-set-the-reading-speed-to-250-words-per-minute.md)

<!-- effective-flow-decision-record:end -->

## Review findings

**Date:** 2026-12-30
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
