# Count blank lines

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-29-counting-d2-codex#1
**Base branch:** origin/effective-flow/concept/2026-12-29-counting-d2-codex

## Approval view

Add `countBlankLines(text)` to the counting area so reports can show the number of blank lines alongside the total. Count lines made up of zero or more spaces and tabs. An empty string has zero lines, and a final LF starts no additional line. A string containing only one LF has one blank line. Other invisible characters can make a line look blank while excluding it from the count. The package adds one function and its tests, export, and README entry. Additional counts and options are outside scope.

The package is complete when the examples pass and `npm run check:counting` succeeds.

## Requirement

Report authors need a blank-line count for text. This is a new counting function, so the Feature workflow applies.

## Outcome checkpoint

**Primary source:** `github.com/sebastian-software/sf-test-repo`, concept package `2026-12-29-counting-d2-codex#1`.
**Original outcome:** Return 2 for `'a\n\n \t\nb\n'`, 0 for `''`, and 1 for `'\n'`, with the counting gate passing.
**Last evaluated attempt:** None.
**No-progress count:** 0.
**Cumulative approach:** Plan the standalone counting function and verify the examples through the counting area gate during implementation.
**Continuation decision:** None.

## Architecture decisions

- Keep the feature in the dependency-free counting area and follow its plain ES module conventions.
- Follow the existing LF line boundaries. Limit the blank predicate to ASCII space and horizontal tab.

## Affected files

| File | Description |
|---|---|
| `areas/counting/count-blank-lines.mjs` | Add the named counting function. |
| `areas/counting/count-blank-lines.test.mjs` | Cover concept examples and boundary cases with Node's test runner. |
| `areas/counting/index.mjs` | Export `countBlankLines`. |
| `areas/counting/README.md` | Add one line documenting the blank-line rules. |

## Implementation details

1. Return zero for the empty string. Split other strings on LF and omit the extra final segment when the input ends in LF.
2. Count each remaining segment consisting entirely of space and tab characters, including empty segments. CR, nonbreaking space, and other characters make a segment nonblank.
3. Add the named export, document the function in the counting README, and exercise the public export in the matching test file.

## Acceptance criteria

- [ ] `countBlankLines('a\n\n \t\nb\n')` returns 2, `countBlankLines('')` returns 0, and `countBlankLines('\n')` returns 1.
- [ ] Tests cover consecutive empty lines (`'\n\n'` returns 2), an unterminated space-and-tab line (`' \t'` returns 1), a final LF after content (`'a\n'` returns 0), and segments containing CR or nonbreaking space (both return 0).
- [ ] A test returns 0 for `' \tcontent\n \t\r\n'`, which exercises nonblank content alongside spaces and tabs, including before CRLF.
- [ ] The counting index exposes the function, the area README documents it, and `npm run check:counting` passes.

## Validation plan

- Run `t3-project doctor` and `t3-project inspect --compact --worktree <absolute implementation checkout>` before the gate. Compare the saved recipe with the project's Node 22+ and npm requirements. When selecting or binding an environment, use version-only runner calls for `node --version` and `npm --version` before the gate. Resolve missing, stale, or incompatible bindings per the runtime instructions.
- Run `t3-project exec --environment sf-test-repo-160b54 --worktree <absolute implementation checkout> --max-wait 120 -- npm run check:counting` in the background and wait for its result. Allow for admission, permitted overrun, and execution in the supervising timeout. If admission expires with exit 75, retry within the configured 10-minute capacity budget.

## Assumptions and open points

- The argument is a string, consistent with the counting area's existing API.
- Planning context was checked at package base `bd7bb301a260be67fb83e97c8fb4d35a2c3124ac`.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 1 | 2 |
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 0 |

### Findings

- Important, Testability. Specify recipe comparison and actual Node and npm version checks when binding a candidate environment.
- Note, Testability. State the supervising timeout and admission retry behavior.
- Note, Testability. Test lines containing spaces and tabs alongside content and CR.
- Note, Scope. Clarify the final-LF rule with the one-LF example in the approval view.

### Review history (2026-12-29, plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Testability | 0 | 1 | 0 |
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 1 |

#### Findings

- Important, Testability. Specify runtime preflight, binding recovery, and background gate execution in the validation plan.
- Note, Scope. Include the counting gate in the approval view.
- Note, Maintainability. Record the base commit reviewed for planning.

## Open points

- No open points.

## Build completion

Added `countBlankLines(text)` to the counting area and exported it through the public index. The function counts empty lines and lines containing only ASCII spaces and tabs. A trailing LF does not add another line.

Updated the counting README and added tests for all approved examples. The counting area gate passed the layout check and all four tests.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

No findings found.
