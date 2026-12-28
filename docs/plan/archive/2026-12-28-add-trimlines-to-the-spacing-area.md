# Add trimLines to the spacing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-spacing-ab-codex#2
**Base branch:** origin/effective-flow/concept/2026-12-28-spacing-ab-codex

## Approval view

- **Intent** Add `trimLines(text)` so callers can clean pasted text before storing it.
- **Behavior** Use `splitLines`, remove trailing U+0020 spaces from each line, and rejoin with LF. Preserve leading and internal spaces on lines with content, empty lines, and the final line break when present.
- **Scope** Add the function and its tests, expose it from the spacing index, and document it in the spacing README. The function takes one string argument.
- **Non-goals** Options and the other spacing functions are outside this package.
- **Risk** The function preserves a lone CR as text. If that CR ends a segment, it can sit next to an emitted LF, and a later call will recognize the resulting pair as CRLF.

## Requirement

Package 2 adds a public `trimLines(text)` function. The concept specifies that `trimLines('a  \r\nb ')` returns `'a\nb'` and reuses the line splitter from package 1. This is a new library API, so the Feature workflow applies.

## Outcome checkpoint

**Primary source:** `github.com/sebastian-software/sf-test-repo`, package 2 of the [spacing concept](../concept/2026-12-28-spacing-ab-codex.md#roadmap-and-work-packages).

**Original outcome:** Remove trailing spaces line by line using `splitLines`, return LF separators, and pass the spacing gate with the new module, test, public export, and README entry.

**Last evaluated attempt:** None. At the dispatch base `a6c24c789f722441044c8119baba0da2dc50a99c`, `areas/spacing/index.mjs` exports `collapse` and `splitLines`. There is no `trimLines` export.

**No-progress count:** 0.

**Cumulative approach:** Package 1 supplied the shared splitter. This package specifies the per-line transformation, public entry point and acceptance cases.

**Continuation decision:** Proceed with the first implementation within the four spacing files listed below.

## Architecture decisions

- Import `splitLines` directly from its sibling module so the line-boundary rule stays in one place.
- Remove consecutive U+0020 spaces at the end of each split segment. Tabs, lone CR and other whitespace remain part of the line.
- Join every segment with LF, including empty segments, to preserve line structure and normalize separators.

## Affected files

| File | Description |
| --- | --- |
| `areas/spacing/trim-lines.mjs` | Add the named `trimLines` export using the shared splitter. |
| `areas/spacing/trim-lines.test.mjs` | Test exact outputs through the public spacing entry point with `node:test` and `node:assert/strict`. |
| `areas/spacing/index.mjs` | Re-export `trimLines`. |
| `areas/spacing/README.md` | Add one line documenting trailing spaces and LF output. |

## Implementation details

1. Split the input with `splitLines(text)` and remove the maximal suffix of literal spaces from each segment.
2. Join the full sequence with `\n` and return the resulting string.
3. Add the public export, README line and tests for the acceptance cases.

## Acceptance criteria

- [ ] `trimLines('a  \r\nb ')` returns `'a\nb'` through the public spacing export. The implementation uses `splitLines` to determine line boundaries.
- [ ] `trimLines('  a b  \r\n  \nb \r\n')` returns `'  a b\n\nb\n'`, preserving leading and internal spaces, a blank line and the final break.
- [ ] Empty input and a string of spaces both return `''`. `trimLines('a\t  \r\nb \r\r\nc\u2028  ')` returns `'a\t\nb \r\nc\u2028'`.
- [ ] The spacing README lists the function and `npm run check:spacing` passes.

## Validation plan

- If the assigned base advances, recheck the affected paths for overlap. Confirm that `splitLines` still splits LF and CRLF while preserving empty segments and lone CR, and that the spacing gate is still defined. Revise the plan if it no longer matches the splitter contract or prescribed gate.
- Before either test command, run `t3-project doctor` and `t3-project inspect --compact --worktree` for the assigned implementation worktree. Follow the runner setup instructions if the binding is missing, stale or incompatible.
- During implementation, run `node --test areas/spacing/trim-lines.test.mjs` directly through `t3-project` to check the new public API cases.
- Run `npm run check:spacing` directly through `t3-project`. Use `sf-test-repo-160b54` with at most 120 seconds of admission wait. The gate checks the area layout and runs the spacing tests.

## Assumptions and open points

- The plan interprets the concept’s “spaces” as U+0020. The input contract covers strings.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

### Findings

- **Testability (Note, resolved).** The validation plan places runner preflight before both the focused test and the spacing gate.

### Review history (2026-12-28, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 1 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 1 | 0 |
| Maintainability | 0 | 0 | 1 |

#### Findings

- **Scope (Important, resolved).** The approval view names options and the other spacing functions as outside this package.
- **Error cases (Note, resolved).** The approval view describes how a subsequent call can interpret a preserved CR followed by an emitted LF.
- **Testability (Note, resolved).** The validation plan includes the focused test command alongside the spacing gate.
- **Maintainability (Note, resolved).** The validation plan checks the splitter behavior when the assigned base advances.

## Open points

- No open points.

## Build completion

- Added `trimLines(text)` to the spacing API. It uses `splitLines`, removes trailing U+0020 spaces from each segment, and rejoins the segments with LF.
- Updated the spacing index and README. The public API tests cover mixed separators, blank and final lines, empty input, and preservation of tabs, lone CR, and Unicode line separators.
- The focused test and `npm run check:spacing` both passed through `t3-project`. The spacing gate passed the layout check and all three area tests.

## Review findings

**Date:** 2026-12-28
**Reviewer:** Node.js reviewer

No findings found.
