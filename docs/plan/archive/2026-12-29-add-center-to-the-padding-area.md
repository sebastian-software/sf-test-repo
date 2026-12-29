# Add center to the padding area

**Plan status:** Implemented
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-padding-d-codex#1
**Base branch:** origin/effective-flow/concept/2026-12-28-padding-d-codex

## Approval view

- Add `center(line, width)` so callers can center headings above plain-text tables.
- Add spaces on both sides, with the extra space at the end when the padding is odd. Keep lines at or above the requested width as they are.
- Require non-negative integer widths and throw `RangeError` for invalid widths. Count Unicode code points; wide characters may look off-center in a terminal.
- Verify the change with the padding gate, `npm run check:padding`.
- The API takes a line and a width. Custom fill characters and options are outside the scope.

## Requirement

The padding area exports `padRight`, which appends spaces at the end of a line. Add `center` as a separate feature so a caller can put a heading in the middle of a given width.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, [concept package `2026-12-28-padding-d-codex#1`](../concept/2026-12-28-padding-d-codex.md#roadmap-and-work-packages).
- **Original outcome:** Center a line with spaces, with odd padding favoring the end. Preserve overlong lines and reject negative widths.
- **Last evaluated attempt:** None. The planning checkout was clean at `f2e5538` on 2026-12-29.
- **No-progress count:** 0.
- **Cumulative approach:** The existing padding module establishes the width convention. The new function, export, test and README entry remain to be added and verified by the padding gate.
- **Continuation decision:** None.

## Architecture decisions

- Use the existing layout for standalone ES modules in `areas/padding/`. Keep the work confined to the four files below.
- Match `padRight` for non-negative integer widths and code-point counting.

## Affected files

| File | Description |
|---|---|
| `areas/padding/center.mjs` | Add the named `center` export. |
| `areas/padding/center.test.mjs` | Cover centering and width validation with the built-in Node.js test runner. |
| `areas/padding/index.mjs` | Re-export `center` from the area entry point. |
| `areas/padding/README.md` | Add one line describing `center(line, width)`. |

## Implementation details

1. Check that `width` is a non-negative integer before calculating padding. Throw a `RangeError` for an invalid width.
2. Count the line's Unicode code points as `padRight` does. Return the line as-is if its length meets or exceeds the width. Otherwise, put half the missing spaces, rounded down, before the line and the rest after it.
3. Add the export and README entry. Import `center` from `./index.mjs` in the test. Cover odd and even padding, an equal-width line, an overlong line, an empty line at zero width, a line containing a supplementary Unicode character, and invalid widths.

## Acceptance criteria

- [ ] The padding gate passes with tests that verify `center('ab', 5)` returns `' ab  '`, `center('ab', 4)` returns `' ab '`, `center('ab', 2)` returns `'ab'`, `center('abcd', 2)` returns `'abcd'`, an empty line at zero width stays empty, `center('😀', 3)` returns `' 😀 '`, and negative and fractional widths throw `RangeError`.
- [ ] `index.mjs` exposes the new function by name and the padding README lists it with its two arguments.

## Validation plan

Preflight the assigned implementation checkout with `t3-project doctor` and `t3-project inspect --compact --worktree <checkout>`. If the binding is missing, stale or incompatible, set up a fitting environment according to the runtime instructions before the gate. Run `npm run check:padding` as the direct command through `t3-project exec` for that checkout, with `--environment sf-test-repo-160b54` and `--max-wait 120`. The gate checks the area layout and runs the existing and new tests.

## Assumptions and open points

- The concept leaves fractional widths and character counting implicit. This plan follows the existing `padRight` convention for both.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 1 |

### Findings

- **Scope, Note.** The approval view omitted the explicit width error and gate; both are now stated.
- **Testability, Note.** The validation plan now states how to recover from an unsuitable environment binding and specifies the project's direct gate command.
- **Maintainability, Note.** The existing padding conventions and area gate provide the baseline for this change.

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
| Maintainability | 0 | 0 | 0 |

#### Findings

- **Testability, Note.** The layout gate checks export names. The planned tests now exercise the function through the area entry point.
- **Testability, Note.** The validation plan now names the runner preflight and admission limit.

## Open points

- No open points.

## Build completion

- Added `center(line, width)` in the padding area and exported it through the area index. It counts Unicode code points and puts the extra space at the end when padding is odd.
- Added the padding README entry and tests through the public export for the width and Unicode cases in the plan.
- `npm run check:padding` passed through the prescribed runner environment. The layout check and all five tests passed.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

No findings found.
