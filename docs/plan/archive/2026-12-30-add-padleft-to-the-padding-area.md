# Add padLeft to the padding area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-30-labels-p8-claude#2
**Base branch:** origin/effective-flow/concept/2026-12-30-labels-p8-claude

## Approval view

- **Intent:** The `padding` area gets `padLeft(line, width)`, which puts spaces before a line until it has the given width, so that numbers in a column end at the same place.
- **Behavior:** A line that already has the width or is longer stays as it is. A width that is not an integer from 0 upwards, such as a negative or fractional one, throws a `RangeError`.
- **Non-goals:** No change to `padRight` or any other existing function. No options and no other fill character. No other area and nothing in `tools/`.
- **Decisions:** The function has its own file and imports no other function. Width counts Unicode code points, as in `padRight`.
- **Risks:** None known beyond ordinary implementation errors.
- **Check:** `npm run check:padding`.

## Requirement

Work package 2 of the concept `docs/concept/2026-12-30-labels-p8-claude.md`: callers format number columns by hand,
each in a slightly different way. The library offers `padRight` for filling a line at its end, but nothing that aligns a
line to the right. `padLeft(line, width)` closes that gap.

The recommended workflow is Feature, because the package adds a new public function and changes no existing behavior.

## Outcome checkpoint

**Primary source:** `docs/concept/2026-12-30-labels-p8-claude.md`, work package 2, in `github.com/sebastian-software/sf-test-repo`
**Original outcome:** Numbers in a column end at the same place; "Done when" of the package holds, without changing existing functions and without options.
**Last evaluated attempt:** None
**No-progress count:** 0
**Cumulative approach:** None yet
**Continuation decision:** None

## Architecture decisions

- `padLeft` stands alone in `areas/padding/pad-left.mjs` and imports nothing, `padRight` included. The concept decides that every function stands alone.
- The width is measured in Unicode code points. The concept sets this for all its functions, and `padRight` counts the same way, so both functions give the same line the same width.
- The width check accepts exactly the integers from 0 upwards, the same set as `padRight`. Every other value throws a `RangeError`, whose message says that the width must be a non-negative integer.

## Affected files

| File | Description |
|---|---|
| `areas/padding/pad-left.mjs` | New: the function `padLeft(line, width)` with a one-line comment on its behavior |
| `areas/padding/pad-left.test.mjs` | New: tests for the function |
| `areas/padding/index.mjs` | Add the export of `padLeft` |
| `areas/padding/README.md` | Add one line about `padLeft(line, width)` |

## Implementation details

### Approach

1. Create `areas/padding/pad-left.mjs` in the form of `areas/padding/pad-right.mjs`: check the width first, then return the missing number of spaces followed by the unchanged line.
2. Create `areas/padding/pad-left.test.mjs` with `node:test` and `node:assert/strict`, as in `areas/padding/pad-right.test.mjs`. Cover each case of the acceptance criteria.
3. Export `padLeft` from `areas/padding/index.mjs` and leave the existing export as it is.
4. Add the line about `padLeft(line, width)` to the list in `areas/padding/README.md`, in the form of the `padRight` line.

### Edge cases

- A line exactly as long as the width stays as it is.
- An empty line becomes a line of `width` spaces; with width 0 it stays empty.
- A character outside the Basic Multilingual Plane, such as an emoji, counts as one character.
- An invalid width throws even when the line would need no spaces.

## Acceptance criteria

- [ ] `padLeft('7', 3)` returns `'  7'`.
- [ ] `padLeft('abcd', 2)` returns `'abcd'`, and `padLeft('ab', 2)` returns `'ab'`.
- [ ] `padLeft('', 2)` returns two spaces, and `padLeft('', 0)` returns `''`.
- [ ] `padLeft('😀', 3)` returns two spaces followed by the emoji.
- [ ] `padLeft('a', -1)`, `padLeft('a', 1.5)` and `padLeft('a', '3')` each throw a `RangeError`.
- [ ] `areas/padding/index.mjs` exports `padLeft` and `padRight`, and `areas/padding/README.md` has one line about each.
- [ ] `areas/padding/pad-right.mjs` and `areas/padding/pad-right.test.mjs` are unchanged.
- [ ] `npm run check:padding` passes; its tests cover the return values and errors listed above.

## Validation plan

- While working: `node --test areas/padding/pad-left.test.mjs`.
- As the complete validation: `npm run check:padding`, started directly. Where commands run through a runner with prepared environments, use the environment `sf-test-repo-160b54` and let the gate wait at most 120 seconds for admission, as `AGENTS.md` says.
- Compare the changed files with the table above; besides them, only the plan file itself may differ.

## Assumptions and open points

- Verified in the code: `padRight` counts code points and rejects every width that is not an integer from 0 upwards; `tools/check.mjs` requires a test file, an export and a `README.md` line for each function file.
- Assumption: callers pass the line as a string, as with `padRight`; the function converts and checks nothing else.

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

### Review history (2026-12-30, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

#### Findings

- **Testability, Note:** The architecture decisions reject every width that is not an integer from 0 upwards, but the criteria named only a negative and a fractional width. Adjustment: the criterion now also names a width given as a string, and the approval view states the full rule.

## Open points

- No open points.

## Build completion

**Date:** 2026-12-30
**Workflow:** effective-flow build

- **Requirement:** `padLeft(line, width)` in the `padding` area, implemented as planned and without a material change.
- **Architecture decisions:** As planned: the function stands alone, counts Unicode code points and checks the width first.
- **Affected files:** `areas/padding/pad-left.mjs` and `areas/padding/pad-left.test.mjs` (new), `areas/padding/index.mjs` and `areas/padding/README.md` (one line each).
- **Test results:** `npm run check:padding` passed with exit code 0: layout and 5 tests, 4 of them new. No product file changed after that run.
- **Documentation:** The `README.md` of the area is updated. The root `README.md` and `AGENTS.md` list no functions and need no change.

<!-- effective-flow-decision-record:begin v1 -->

### Scored decisions

No scored decision is recorded for this package.

<!-- effective-flow-decision-record:end -->

## Review findings

**Date:** 2026-12-30
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
