# Count a hyphenated word as two words

**Plan status:** Implemented
**Source:** effective-flow iterate
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-31-word-count#1
**Base branch:** origin/effective-flow/concept/2026-12-31-word-count

## Approval view

- **Intent:** `countWords(text)` counts a hyphenated word such as `well-known` as two words, one for each part.
- **Changed decision:** 1-D1 from "One word" to "Two words".
- **Affected requirement:** READ-002, changed. Work package 1 added it and work package 3 changed it before.
- Requirement delta: modify READ-002 — The page states the number of words of a text
- **Decisions:**
  - White space separates words, and so does a hyphen between other characters of a word. `mother-in-law` counts as three words.
  - Leading, trailing and repeated hyphens add no word. A hyphen on its own between spaces still counts as one word, so `a - b` stays at 3.
  - Only the plain hyphen `-` separates, not a dash.
- **Non-goals:** No reading time from the number of words, `readingTime` and READ-001 stay as they are. No options, the function takes only the text. No change to the rounding of `statedWords`.
- **Risks:** A date such as `2026-12-31` counts as three words. `statedWords` takes its number from `countWords`, so a text with hyphens states a higher number and reaches the rounding from 1,000 words on earlier. The gate of `counting` runs for about 40 minutes.
- **Check:** `npm run check:counting` passes.

## Requirement

The user changed decision 1-D1 of work package 1 of the concept `docs/concept/2026-12-31-word-count.md`: a hyphenated word
counts as two words. The concept leaves this choice to package 1, because both answers fit the outcome. `countWords` and
READ-002 state the old choice and have to change together.

The workflow is Feature, because the page states a different number for texts with hyphenated words.

## Outcome checkpoint

**Primary source:** Work package 1 of `docs/concept/2026-12-31-word-count.md` in `sebastian-software/sf-test-repo`
**Original outcome:** One rule for the number of words that the page states, available as `countWords(text)` and stated in READ-002
**Last evaluated attempt:** Work package 1 delivered the rule with a hyphenated word as one word
**No-progress count:** 0
**Cumulative approach:** One function with its test and one invariant, changed in place
**Continuation decision:** The user changed decision 1-D1 to "Two words"

## Architecture decisions

- **A word is a part between separators.** Separators are white space, as `\s` of JavaScript matches it, and hyphens (`-`) inside a run of other characters. The function counts the runs of characters that are neither white space nor hyphens.
- **A free-standing run of hyphens counts as one word.** This keeps the risk the concept accepted, by which a single character between spaces counts as a word, and the existing test for `a - b`.
- **The invariant keeps its first condition and replaces the second.** The count of two texts joined by one space still equals the sum of their counts. The old second condition, by which replacing hyphens by a letter keeps the count, no longer holds. The new one says that replacing each run of hyphens between two characters that are neither white space nor hyphens by a space keeps the count.

## Affected files

| File | Description |
|---|---|
| `areas/counting/count-words.mjs` | The new rule and its one-line comment |
| `areas/counting/count-words.test.mjs` | The hyphen test states the new counts and the edge cases |
| `areas/counting/invariants.mjs` | Second condition of the entry `countWords` replaced |
| `areas/counting/README.md` | The line about `countWords(text)` states the new rule |
| `docs/system/specs/reading-information.md` | READ-002 with the new rule and the new result for a hyphenated word |

## Requirement deltas

### modify READ-002

Base: 5c4d990e5b8104b7736bf90973e9cb8d25648e29d9c4b7252ec0f5710547a193

```markdown
## READ-002: The page states the number of words of a text

The page states the number of words of a text. Words are separated by white space and by hyphens inside a word, so each part of a hyphenated word counts as one word. Leading, trailing and repeated hyphens add no word. A hyphen between white space counts as one word. A text without content has 0 words. Below 1,000 words the page states the exact number. From 1,000 words on it states the number rounded down to full hundreds.

### Scenario: Words separated by spaces and line breaks

- WHEN the number of words of a text with `one two` on its first line and `three` on its second line is requested
- THEN the result is 3

### Scenario: Hyphenated word

- WHEN the number of words of the text `well-known` is requested
- THEN the result is 2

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

1. Change the hyphen test in `areas/counting/count-words.test.mjs` to the counts listed under "Acceptance criteria".
2. Change `areas/counting/count-words.mjs` to count the runs of characters that are neither white space nor hyphens, plus each run of hyphens that stands alone between white space or the ends of the text. Adjust the comment.
3. Replace the second condition of the entry `countWords` in `areas/counting/invariants.mjs` as described under "Architecture decisions".
4. Change the line about `countWords(text)` in `areas/counting/README.md`.
5. READ-002 changes through the requirement delta when this plan is archived, not by hand.

### Edge cases

- `-a` and `a-` count as 1, `a--b` as 2, `-` as 1, `a -- b` as 3.
- An empty text and a text of white space only still return `0`.

## Acceptance criteria

- [ ] `countWords('well-known')` returns `2` and `countWords('mother-in-law')` returns `3`, covered by a test.
- [ ] `countWords('a--b')` returns `2`, `countWords('-a')` and `countWords('a-')` return `1`, covered by a test.
- [ ] `countWords('a - b')` returns `3` and `countWords('-')` returns `1`, covered by a test.
- [ ] The other tests of `countWords` and all tests of `statedWords` pass unchanged.
- [ ] The invariant entry `countWords` has both conditions from "Architecture decisions".
- [ ] `docs/system/specs/reading-information.md` contains READ-002 with the text of the requirement delta, and READ-001 is unchanged.
- [ ] `npm run check:counting` passes with its full sampling check.

## Validation plan

- While working: `node --test areas/counting/count-words.test.mjs`.
- Complete validation: `npm run check:counting`, started directly and once on the final state. It takes about 40 minutes because of `areas/counting/sampling.json`.
- Where commands run through a runner with prepared environments, use the environment and the admission wait that `AGENTS.md` names.

## Assumptions and open points

- `statedWords` and its tests need no change, because it takes its number from `countWords` and its test texts contain no hyphens.
- The archived plans of work packages 1 and 3 keep their text as history. Only the decision record of package 1 gets the new choice.

## Open points

- No open points.
