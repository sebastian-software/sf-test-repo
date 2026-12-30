# Set the reading speed to 250 words per minute

**Plan status:** Implemented
**Source:** effective-flow iterate
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-30-reading-time-r7-claude#2
**Base branch:** origin/effective-flow/concept/2026-12-30-reading-time-r7-claude

## Approval view

- **Intent:** `readingTime(text)` uses a reading speed of 250 instead of 200 words per minute, because the user changed decision 2-D1.
- **Affected requirements:** READ-001.
- Requirement delta: modify READ-001 — The reading time is stated in whole minutes
- **Changed decision:** 2-D1. Old choice: 200 words per minute. New choice: 250 words per minute.
- **Earlier changes of READ-001 on this branch:** work package 2 set the speed to 200 words per minute.
- **External interface:** `readingTime(text)` keeps its name and argument. Many texts of more than 200 words now get a shorter reading time; for example, 450 words give 2 minutes instead of 3.
- **Non-goals:** No change to `countLines` or `countWords`, no reading time per language, no options.
- **Risks:** The reading speed is an average; slower readers need longer than stated.
- **Checks:** `npm run check:counting`.

## Requirement

The user changed decision 2-D1 of work package 2 of the concept "Honest reading time (r7-claude)":
the reading speed is 250 words per minute. Today `readingTime` divides the number of words by 200, and
READ-001 names that speed.

The recommended workflow is Feature, because the behavior that visitors see changes.

## Outcome checkpoint

**Primary source:** Decision 2-D1 in `docs/plan/archive/2026-12-30-derive-the-reading-time-from-the-number-of-words.md` in `github.com/sebastian-software/sf-test-repo`.
**Original outcome:** `readingTime(text)` follows from the number of words at 250 words per minute, and READ-001 states this speed; the scope is `areas/counting/` and READ-001.
**Last evaluated attempt:** None.
**No-progress count:** 0
**Cumulative approach:** None yet.
**Continuation decision:** None.

## Architecture decisions

- The speed stays one named constant inside `areas/counting/reading-time.mjs` that is not exported,
  because the concept wants no options. Only its value changes.
- The formula stays: the number of words from `countWords` divided by the speed, rounded up.

## Affected files

| File | Description |
|---|---|
| `areas/counting/reading-time.mjs` | The constant for the reading speed changes from 200 to 250 |
| `areas/counting/reading-time.test.mjs` | The tests cover the boundaries of the new speed |
| `areas/counting/README.md` | The `readingTime(text)` line names 250 words per minute |
| `docs/system/specs/reading-information.md` | READ-001 changes as the requirement delta below says |

## Requirement deltas

### modify READ-001

Base: 3b75d9ea05e61aab57dcc3609d541435121686b9a67ccb7fa0dd78807e31cc28

```markdown
## READ-001: The reading time is stated in whole minutes

The page states the reading time of a text as its number of words divided by a reading speed of 250 words per minute, rounded up to whole minutes, and 0 minutes for a text without content.

### Scenario: Text with content

- WHEN the reading time of a text with 450 words is requested
- THEN the result is 2

### Scenario: Text without content

- WHEN the reading time of an empty text is requested
- THEN the result is 0
```

## Implementation details

### Approach

1. In `areas/counting/reading-time.mjs`, set the constant for the reading speed to 250.
2. In `areas/counting/reading-time.test.mjs`, change the tests to the results in the acceptance
   criteria.
3. In `areas/counting/README.md`, name 250 words per minute in the `readingTime(text)` line.
4. Do not edit `docs/system/specs/reading-information.md` by hand. The implementing workflow applies
   the requirement delta when it archives this plan. The two scenarios keep their names, so their
   `Tests:` lines stay.

### Edge cases

- Empty text and text of white space only: `0`.
- 1 to 250 words: `1`.
- Exactly 250 or 750 words: `1` and `3`, without an extra minute.
- One word more than a full minute, such as 251 words: the next minute, `2`.

## Acceptance criteria

- [ ] `readingTime('')` and `readingTime(' \n\t ')` return `0`.
- [ ] `readingTime` returns `1` for a text of 1 word and of 250 words, and `2` for 251 words.
- [ ] `readingTime` returns `2` for a text of 450 words and `3` for a text of 750 words.
- [ ] `areas/counting/reading-time.test.mjs` covers every result above.
- [ ] The `readingTime(text)` line in `areas/counting/README.md` names 250 words per minute and the rounding up.
- [ ] READ-001 in `docs/system/specs/reading-information.md` matches the requirement delta of this plan.
- [ ] `npm run check:counting` passes.

## Validation plan

- While working: `node --test areas/counting/reading-time.test.mjs`.
- Complete gate: `npm run check:counting`. It checks the layout and runs all tests of the area.
- Both run as `AGENTS.md` prescribes, through the prepared environment it names where a runner is used.
- READ-001: compare the changed requirement with the delta after the workflow applied it.

## Assumptions and open points

- The glossary term "Reading time" already means whole minutes, so the glossary stays unchanged.
- No later work package uses the reading speed; package 2 is the last one of the concept.

## Open points

- No open points.
