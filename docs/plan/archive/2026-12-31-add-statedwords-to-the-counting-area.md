# Add statedWords to the counting area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-31-word-count#3
**Base branch:** origin/effective-flow/concept/2026-12-31-word-count

## Approval view

- **Intent:** The `counting` area gets `statedWords(text)`, the number of words as the page states it: exact for short texts, rounded for long ones.
- **Affected requirement:** READ-002, changed.
- Requirement delta: modify READ-002 — The page states the number of words of a text
- **Decisions:**
  - Below 1,000 words the number is exact. From 1,000 words on it is rounded down to full hundreds. The concept decided both.
  - The number comes from `countWords`, so the counting rule of READ-002 (white space only, 1-D1) stays as it is.
- **Non-goals:** No reading time from the number of words, `readingTime` and READ-001 stay as they are. No options, the function takes only the text. No change to `countWords`.
- **Risks:** The stated number of a long text is up to 99 words below the exact one, which the concept wants. The gate of `counting` runs for about 40 minutes.
- **Check:** `npm run check:counting` passes.

## Requirement

Work package 3 of the concept `docs/concept/2026-12-31-word-count.md` asks for `statedWords(text)` in `areas/counting/`: a
number that visitors take in at a glance, also for long texts. It builds on `countWords` from work package 1, and READ-002
has to state the rounding with a matching scenario.

The workflow is Feature, because the library gets a new public function and the page states a different number for long texts.

## Outcome checkpoint

**Primary source:** Work package 3 of `docs/concept/2026-12-31-word-count.md` in `sebastian-software/sf-test-repo`
**Original outcome:** A number of words that visitors take in at a glance, available as `statedWords(text)` and stated in READ-002
**Last evaluated attempt:** None
**No-progress count:** 0
**Cumulative approach:** None, this is the first plan
**Continuation decision:** None

## Architecture decisions

- **`statedWords` calls `countWords`.** It imports the function from `./count-words.mjs` and only rounds its result. The counting rule stays in one place and builds on 1-D1, by which a hyphenated word counts as one word.
- **The function returns a number.** It returns `1200`, not a formatted text such as `1,200`, like the other functions of the area.
- **The invariant builds its own long text.** The sampling check passes texts of at most 39 characters, which never reach 1,000 words. The entry therefore repeats the first random text, followed by a space, ten times the random count. The result covers both sides of the limit within one run.
- **The invariant states properties instead of the formula.** Below 1,000 words the stated number equals `countWords`. From 1,000 on it is a multiple of 100, not above `countWords` and less than 100 below it.

## Affected files

| File | Description |
|---|---|
| `areas/counting/stated-words.mjs` | New file with the exported function `statedWords(text)` and a one-line comment that states the rounding |
| `areas/counting/stated-words.test.mjs` | New test file beside it |
| `areas/counting/index.mjs` | Export `statedWords` |
| `areas/counting/README.md` | One line about `statedWords(text)` |
| `areas/counting/invariants.mjs` | Import `statedWords` and add one entry for it |
| `docs/system/specs/reading-information.md` | READ-002 with the rounding and two new scenarios |

## Requirement deltas

### modify READ-002

Base: 1743c0613c95a1087bfdb1f409563b89ea20c2703efca35263dd412e6a5406e0

```markdown
## READ-002: The page states the number of words of a text

The page states the number of words of a text. Words are separated by white space only, so a hyphenated word counts as one word. A text without content has 0 words. Below 1,000 words the page states the exact number. From 1,000 words on it states the number rounded down to full hundreds.

### Scenario: Words separated by spaces and line breaks

- WHEN the number of words of a text with `one two` on its first line and `three` on its second line is requested
- THEN the result is 3

### Scenario: Hyphenated word

- WHEN the number of words of the text `well-known` is requested
- THEN the result is 1

### Scenario: Text without words

- WHEN the number of words of an empty text is requested
- THEN the result is 0

### Scenario: Text just below the rounding

- WHEN the page states the number of words of a text with 999 words
- THEN the stated number is 999

### Scenario: Long text

- WHEN the page states the number of words of a text with 1,250 words
- THEN the stated number is 1200
```

## Implementation details

### Approach

1. Write `areas/counting/stated-words.test.mjs` in the style of `count-words.test.mjs`, with the cases listed under "Acceptance criteria". Build the long texts by repeating a word followed by a space.
2. Add `areas/counting/stated-words.mjs`. The function takes the result of `countWords(text)`, returns it unchanged below 1,000 and otherwise rounded down to the next multiple of 100.
3. Export it from `areas/counting/index.mjs`, after `readingTime` in alphabetical order.
4. Add one line to `areas/counting/README.md`, in the form of the existing lines. It says that `statedWords(text)` returns the number of words that the page states, rounded down to full hundreds from 1,000 words on.
5. Add the entry `statedWords` to `areas/counting/invariants.mjs` as described under "Architecture decisions". It uses the first random text and the random count, the third argument.
6. Change READ-002 in `docs/system/specs/reading-information.md` to exactly the text of the requirement delta. Keep the three existing `Tests:` paragraphs and put `Tests: areas/counting/stated-words.test.mjs` after each of the two new scenarios.

### Edge cases

- An empty text and a text of white space only return `0`.
- 999 words return `999`, 1,000 words return `1000`: the limit itself belongs to the rounded range and is already a full hundred.
- 1,099 words return `1000` and 1,100 words return `1100`, so the number is never rounded up.
- A random count of 0 or a random text without words gives the invariant a text with 0 words, for which the exact number is expected.

## Acceptance criteria

- [ ] `statedWords` returns `999` for a text with 999 words, covered by a test.
- [ ] `statedWords` returns `1200` for a text with 1,250 words, covered by a test.
- [ ] `statedWords` returns `1000` for 1,000 and for 1,099 words and `1100` for 1,100 words, covered by a test.
- [ ] `statedWords('')` and `statedWords(' \n\t')` return `0`, covered by a test.
- [ ] `areas/counting/stated-words.mjs` takes the number from `countWords` and has no counting rule of its own.
- [ ] `areas/counting/index.mjs` exports `statedWords`, `areas/counting/README.md` has one line about it, and `areas/counting/invariants.mjs` has one entry for it that checks texts below and from 1,000 words on.
- [ ] `docs/system/specs/reading-information.md` contains READ-002 with the text of the requirement delta, both new scenarios included, and READ-001 is unchanged.
- [ ] `npm run check:counting` passes with its full sampling check.

## Validation plan

- While working: `node --test areas/counting/stated-words.test.mjs`.
- Complete validation: `npm run check:counting`, started directly and once on the final state. It takes about 40 minutes because of `areas/counting/sampling.json` and prints a line every 30 seconds.
- Where commands run through a runner with prepared environments, use the environment and the admission wait that `AGENTS.md` names.
- Compare READ-002 in the specification with the requirement delta; the archive step of the workflow checks this as well.

## Assumptions and open points

- The repository holds no page code. As with READ-001, the requirement describes what the page states and the function provides the number.
- The caller passes a string, as with the existing functions of the area. The function adds no type check.
- `countWords` stays exported and exact. Only the number that the page states is rounded.
- The glossary stays unchanged, because the package does not name it and READ-002 itself states the rounding.
- `README.md` in the root already describes `counting` as counting lines and words and needs no change.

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

**Date:** 2026-12-31

- **Requirement:** `statedWords(text)` returns the number of words as the page states it, exact below 1,000 words and rounded down to full hundreds from 1,000 words on.
- **Architecture decisions:** Implemented as planned. The function rounds the result of `countWords` and builds on 1-D1, by which a hyphenated word counts as one word.
- **Affected files:** The six files of the table above, no others.
- **Implementation details:** No deviation from the plan. READ-002 carries the text of the requirement delta, READ-001 is unchanged.
- **Test results:** `npm run check:counting` passed on the final state of the code with its full sampling check of 2,400 seconds: layout, 10 tests and all invariants. A first start of the gate was cancelled by a server restart after about 30 seconds without a result, so the gate was started once more on the same content.
- **Documentation:** The area's `README.md` and READ-002 are updated. The root `README.md`, the glossary, the architecture overview and `AGENTS.md` are not affected.
- **Review result:** No findings, no external review report.

<!-- effective-flow-decision-record:begin v1 -->

### Scored decisions

No scored decision is recorded for this package.

<!-- effective-flow-decision-record:end -->

## Review findings

**Date:** 2026-12-31
**Reviewer:** nodejs-reviewer

No findings found.
