# Add splitLines to the spacing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-spacing-ab-codex#1
**Base branch:** origin/effective-flow/concept/2026-12-28-spacing-ab-codex

## Approval view

- **Intent** Provide `splitLines(text)` as the shared line-splitting function in `spacing`.
- **Behavior** Split on LF and CRLF, preserving empty lines and all other characters.
- **Scope** Add the function, its tests, its area export and one README entry. The API takes one string argument.
- **Non-goals** The other spacing functions belong to their own work packages.
- **Risk** Text that uses a lone CR as a line break remains on one line unless it also contains LF or CRLF.

## Requirement

Add a public `splitLines(text)` function so callers and later spacing packages can use one line-splitting rule. This is a new library API, so the Feature workflow applies.

## Outcome checkpoint

**Primary source:** `github.com/sebastian-software/sf-test-repo`, package 1 of the [spacing concept](../../concept/2026-12-28-spacing-ab-codex.md#roadmap-and-work-packages).

**Original outcome:** Split a string on LF and CRLF. Return `['']` for an empty string. Add the module and its test, update the area export and README, and pass the spacing gate.

**Last evaluated attempt:** None. At dispatch base `f2e553813bb19dac4d8caef3260adc77c5c4dc09`, the spacing area exports `collapse` and has no `splitLines` export.

**No-progress count:** 0.

**Cumulative approach:** The plan identifies the public export, separator cases and required gate. Implementation and gate execution remain pending.

**Continuation decision:** Proceed with the first implementation under the approved package scope.

## Architecture decisions

- Put the separator rule in `areas/spacing/split-lines.mjs` as a named ES module export. Use the existing area entry point for callers.
- Use JavaScript string splitting with an optional CR immediately before LF as the separator. Keep the segments that string splitting produces, including empty ones.

## Affected files

| File | Description |
| --- | --- |
| `areas/spacing/split-lines.mjs` | Add the named `splitLines` function. |
| `areas/spacing/split-lines.test.mjs` | Exercise line splitting with `node:test` and `node:assert/strict`. |
| `areas/spacing/index.mjs` | Re-export `splitLines`. |
| `areas/spacing/README.md` | Add one line documenting the separator rule. |

## Implementation details

1. Split a string into ordered segments at every LF or CRLF. Treat each CRLF pair as a single delimiter.
2. Export the function from the area index and add the README entry.
3. Use the public export in the test file and assert exact arrays for the mixed separators, empty input, lone CR, empty lines and preserved characters.

### Edge cases

- `''` returns `['']`.
- `'a\rb'` returns `['a\rb']`.
- `'a\rb\r\r\nc'` returns `['a\rb\r', 'c']`.
- `'\na\r\n\nb\n'` returns `['', 'a', '', 'b', '']`.
- `' a\t\u2028b \r\n\tc '` returns `[' a\t\u2028b ', '\tc ']`.

## Acceptance criteria

- [ ] The spacing entry point exports `splitLines`. Its tests verify that `'a\r\nb\nc'` returns `['a', 'b', 'c']` and that the edge cases above return the stated arrays.
- [ ] The spacing README lists the function and `npm run check:spacing` passes.

## Validation plan

- If the integration branch advances before implementation, confirm the affected files and gate on the newly assigned base.
- Run `npm run check:spacing` directly through `t3-project` in the implementation worktree after runtime preflight. Use the prescribed `sf-test-repo-160b54` environment with at most 120 seconds of admission wait. The gate checks the area layout and runs the spacing tests.

## Assumptions and open points

- The public input contract covers strings. Behavior for other inputs is unspecified.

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
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 0 |

### Findings

- **Scope (Note, resolved).** The outcome checkpoint now names the two additions and two updates.
- **Testability (Note, resolved).** The added case checks that spaces, tabs and U+2028 survive splitting on CRLF.

### Review history (2026-12-28, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 1 | 0 |
| Maintainability | 0 | 0 | 1 |

#### Findings

- **Scope (Important, resolved).** The approval view now assigns the other spacing functions to their own packages.
- **Maintainability (Note, resolved).** The outcome checkpoint now links to the concept’s work packages.

## Open points

- No open points.

## Build completion

- `splitLines(text)` uses one separator for LF and CRLF, preserving empty segments and all other characters.
- The spacing entry point exports the function. The area README documents its behavior, and the tests cover every approved case through the public entry point.
- The focused test and `npm run check:spacing` both passed through `t3-project`. The spacing gate passed the layout check and both tests. The final validation found no changes since the full gate.

## Review findings

**Date:** 2026-12-28
**Reviewer:** Node.js reviewer

No findings found.
