# Count words in the counting area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-29-shuffle-e2-codex#2
**Base branch:** origin/effective-flow/concept/2026-12-29-shuffle-e2-codex

## Approval view

- **Outcome:** Puzzle authors can call `countWords(text)` to count non-whitespace runs in a string. `countWords('one two\nthree')` returns `3` and an empty string returns `0`.
- **Scope:** Add the function, its tests, its public export, and one README entry in `areas/counting/`.
- **Non-goals:** Configurable behavior and random order are outside the concept.
- **Whitespace:** Use the same JavaScript whitespace definition as the existing `collapse` function. Punctuation inside a run stays part of that word.
- **Verification:** Run the counting gate, which checks the area layout and runs its tests.

## Requirement

Package 2 adds a public `countWords(text)` function so callers can measure the length of a puzzle in words. Each maximal run of non-whitespace characters counts once. This is a feature because it adds a new counting operation.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, package 2 of the [Interleaving and word count concept](../concept/2026-12-29-shuffle-e2-codex.md). This package has no dependencies.
- **Original outcome:** Count words by whitespace boundaries and pass the combined counting gate.
- **Last evaluated attempt:** None. At base `b62c4c5`, the counting area exports `countLines` and has no word counter.
- **No-progress count:** 0.
- **Cumulative approach:** Follow the counting area's ES-module layout and verify the new function through its public export and the counting gate.
- **Continuation decision:** None at initial planning.

## Architecture decisions

- Keep `countWords` a deterministic, dependency-free ES module in the counting area. The function takes one string and returns an integer count.
- Use JavaScript `\s` semantics, which `areas/spacing/collapse.mjs` already uses to recognize whitespace. The counting area stays independent of the spacing area.

## Affected files

| File | Planned change |
|---|---|
| `areas/counting/count-words.mjs` | Add the named `countWords` function. |
| `areas/counting/count-words.test.mjs` | Verify word boundaries and zero-count inputs through the public export. |
| `areas/counting/index.mjs` | Add the public `countWords` export alongside `countLines`. |
| `areas/counting/README.md` | Add one line defining the signature and what counts as a word. |

## Implementation details

1. Count the maximal non-whitespace runs in the input, using a global `\S+` match and returning zero when there is no match.
2. Export `countWords` through the area index and add the README entry.
3. Use `node:test` and `node:assert/strict`. Cover `'one two\nthree'` → `3`, `'one'` → `1`, `''` → `0`, `' \t\n'` → `0`, `'  one\t\ttwo\r\nthree\u00a0'` → `3`, `'one\u00a0two'` → `2`, and `'well-known,word !'` → `2`.

## Acceptance criteria

- [ ] `npm run check:counting` exits 0 with `countWords(text)` publicly exported and documented and its tests verifying the concept examples, whitespace boundaries, and punctuation within runs.

## Validation plan

- Run the project runner preflight on the implementation checkout. For focused feedback, run `node --test areas/counting/count-words.test.mjs` through the project runner with `--max-wait` and `--timeout` set.
- Start the full gate in the background with `npm run check:counting` as direct command arguments to `t3-project`, using environment `sf-test-repo-160b54` and `--max-wait 120`. Set the tool timeout to cover admission, runner overhead, and execution. Wait for exit 0.

## Assumptions and open points

- The public input contract is a JavaScript string, consistent with the area's existing text API.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 2 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

### Findings

- **Note · Testability.** Added a single-word case to verify the function counts a string without separators.
- **Note · Testability.** Specified the runner limits for the focused test and the time budget for the full gate.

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

- **Note · Testability.** Added the project runner preflight and the requirement to run the full gate in the background.
- **Note · Scope.** Linked the concept and stated that package 2 has no dependencies.

## Open points

- No open points.

## Build completion

- Added `countWords(text)` to the counting area’s public export and documented its JavaScript whitespace rule. The function counts maximal non-whitespace runs and returns zero for empty or whitespace-only text.
- Added seven cases through the public export in `areas/counting/count-words.test.mjs`. The focused test command exited 0 with four tests passing.
- `npm run check:counting` exited 0 in the project runner after the README review correction. The layout check and all five counting tests passed.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

| Status | Count |
| --- | ---: |
| Fixed | 1 |
| Open / Not implemented | 0 |
