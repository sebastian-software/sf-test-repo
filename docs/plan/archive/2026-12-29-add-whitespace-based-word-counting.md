# Add whitespace-based word counting

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-shuffle-counting-e-codex#2
**Base branch:** origin/effective-flow/concept/2026-12-28-shuffle-counting-e-codex

## Approval view

- Add `countWords(text)` to the counting area so puzzle authors can count the words in a puzzle.
- Count each maximal run of non-whitespace characters once. Use JavaScript's regular-expression whitespace class for separators and return zero for empty or whitespace-only text.
- Keep the API to one string argument with no options. The change needs no dependencies or changes to the shuffle area.

## Requirement

Implement package 2 of the [interleaving and word count concept](../concept/2026-12-28-shuffle-counting-e-codex.md). This is a feature because the counting area's public index currently exports only `countLines`. The package has no prerequisites.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, concept package `2026-12-28-shuffle-counting-e-codex#2`, planning baseline `fb32a3b8c390b6d2dbe9fe5ab578b33394495428`.
- **Original outcome:** Puzzle authors can count the words in a text using the counting area's public API.
- **Last evaluated attempt:** None.
- **No-progress count:** 0.
- **Cumulative approach:** Plan the function, tests, export, and README entry. Implementation and the counting gate are pending.
- **Continuation decision:** None.

## Architecture decisions

- Follow the named ES module export used by `areas/counting/count-lines.mjs` and add it to the area index.
- Match maximal non-whitespace runs using JavaScript's built-in regular expressions. Punctuation inside a run contributes to that run, and adjacent whitespace characters separate runs without creating empty words.

## Affected files

| File | Description |
|---|---|
| `areas/counting/count-words.mjs` | Add the named `countWords` function. |
| `areas/counting/count-words.test.mjs` | Verify exact counts through the public area export. |
| `areas/counting/index.mjs` | Export `countWords` alongside `countLines`. |
| `areas/counting/README.md` | Add one line describing what counts as a word. |

## Implementation details

Before editing, compare the counting area and gate instructions with the planning baseline. Reassess the plan if the public contract or required validation command changed.

1. Implement `countWords(text)` by counting matches of `/\S+/g` and returning zero when there are no matches.
2. Export the function from the area index and add the README entry.
3. Use `node:test` and `node:assert/strict` to cover the concept's multiline example and empty text. Also cover whitespace-only text, surrounding and repeated separators, tabs, nonbreaking space, and punctuation within a run. Verify that `countWords('a\uFEFFb')` returns `2` to distinguish JavaScript's whitespace rule from the Unicode White_Space property.

## Acceptance criteria

- [ ] The public `countWords('one two\nthree')` call returns `3` and `countWords('')` returns `0`.
- [ ] Tests establish that whitespace-only text returns zero, spaces, tabs, newlines and nonbreaking spaces separate runs, and `one,two` counts as one run.
- [ ] The counting README documents the export in one line and `npm run check:counting` passes.

## Validation plan

- Run `t3-project doctor` and `t3-project inspect --compact --worktree` for the assigned implementation worktree. If the binding is missing or incompatible, set up the prescribed environment according to the project runtime instructions. Confirm it provides Node.js 22 or newer before running the focused `node --test areas/counting/count-words.test.mjs` command through the runner.
- Run the prescribed `npm run check:counting` gate as direct command arguments through `t3-project` with environment `sf-test-repo-160b54`. Allow at most 120 seconds of admission wait per attempt within the configured 10-minute capacity-wait budget. Require a successful exit from the full layout and counting test gate.

## Assumptions and open points

- The input is a JavaScript string. The plan uses ECMAScript regular-expression whitespace semantics for the concept's whitespace rule.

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

- Note (Testability). A nonbreaking space alone cannot distinguish JavaScript whitespace from Unicode White_Space. Added a public API test case using U+FEFF.
- Note (Testability). A new implementation worktree may need a runner binding. Added the binding setup and Node.js version check to validation.

### Review history (2026-12-29, plan)

Result at that time: Approved

#### Summary

The internal review found no issues after the plan clarified drift checks and runner admission.

#### Findings

- No findings.

## Open points

- No open points.

## Build completion

- Implemented package 2 of the [interleaving and word count concept](../../concept/2026-12-28-shuffle-counting-e-codex.md).
- Exported `countWords(text)` from the counting area. It counts matches of `/\S+/g` and returns zero
  when there are no matches. The area README describes the public function.
- On Node.js 24.22.2, the focused public API test passed. The prescribed `npm run check:counting`
  gate passed the layout check and both counting tests. The reviewed counting files matched the
  files that passed the gate.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

No findings found.
