# Add indentLines to the spacing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-30-blocks-p8-codex#3
**Base branch:** origin/effective-flow/concept/2026-12-30-blocks-p8-codex

## Approval view

- Add `indentLines(text, count)` so callers can indent nested text blocks for printed output.
- Prefix each non-empty line with the requested number of spaces. Keep LF and CRLF line breaks as supplied, and treat whitespace-only lines as non-empty.
- Accept zero and reject invalid counts with a `RangeError`.
- Limit changes to the new spacing function, its tests, its export, and one README entry. Existing functions and signatures are outside the package scope.
- Test blank lines and trailing line breaks to catch accidental spaces on empty lines.

## Requirement

[Work package 3](../concept/2026-12-30-blocks-p8-codex.md#roadmap-and-work-packages) adds a public
helper to the spacing area for indenting nested blocks. The Feature workflow fits because it
introduces a new callable export. This package has no package dependencies.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, work package 3 of `docs/concept/2026-12-30-blocks-p8-codex.md`.
- **Original outcome:** Indent each non-empty line, return empty text for valid counts, reject negative or fractional counts, and pass the spacing gate.
- **Last evaluated attempt:** Initial plan on 2026-12-30. Inspected spacing files at `88f9937` and the prescribed validation entry point.
- **No-progress count:** 0.
- **Cumulative approach:** Follow the area's independent ES module and adjacent test layout. Implementation and gate execution are pending.
- **Continuation decision:** Proceed within the approved package scope.

## Architecture decisions

- Use a standalone named export. The function can work entirely with the supplied string and count.
- Follow the numeric guard in `areas/padding/pad-right.mjs`: require an integer at least zero before any early return or padding operation.

## Affected files

| File | Description |
| --- | --- |
| `areas/spacing/indent-lines.mjs` | Add the standalone function. |
| `areas/spacing/indent-lines.test.mjs` | Cover the public behavior with Node's test runner. |
| `areas/spacing/index.mjs` | Export `indentLines` alongside the existing spacing API. |
| `areas/spacing/README.md` | Add one line describing the helper. |

## Implementation details

1. Validate `count`. Throw `RangeError` for negative, fractional, or other non-integer values. Return the input unchanged for count zero or empty text after validation.
2. Build and reuse the prefix of `count` ASCII spaces when the first non-empty line needs it. Prefix the content of each non-empty line and preserve the original LF or CRLF delimiters. Keep the line contents, existing indentation, consecutive delimiters, and final delimiter intact.
3. Add the named export and README entry, preserving any entries already added by work package 1 in the shared index and README. Exercise the named export in the adjacent test file using `node:test` and `node:assert/strict`.

## Acceptance criteria

- [ ] `indentLines('a\n\nb', 2)` returns `'  a\n\n  b'`, and `indentLines('', 2)` returns `''`.
- [ ] A zero count preserves the input. At a positive count, whitespace-only line content receives the prefix. `indentLines('\n\r\n', Number.MAX_SAFE_INTEGER)` returns `'\n\r\n'`.
- [ ] `indentLines('a\n\r\nb\r\n', 2)` returns `'  a\n\r\n  b\r\n'`. A leading empty line also stays empty.
- [ ] Negative and fractional counts throw `RangeError`, including when the input is empty. A numeric string also throws `RangeError`.
- [ ] The spacing index exposes the function, the area README documents it, and `npm run check:spacing` passes.

## Validation plan

- Preflight the implementation worktree for `t3-project` and use the prescribed `sf-test-repo-160b54` environment with a 120-second admission limit.
- Run `node --test areas/spacing/indent-lines.test.mjs` for focused feedback, then run the full spacing gate as direct argv `npm run check:spacing`.

## Assumptions and open points

- The concept's distinction between empty and non-empty lines is applied to line length. A line containing spaces or tabs is non-empty.
- When non-empty output would exceed the runtime's string limit, the runtime can throw a `RangeError`.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 1 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 1 |

### Findings

- Note, error cases. Document the runtime string limit for non-empty output.
- Note, testability. Use an exact large count in the delimiter-only case to catch eager allocation.
- Note, maintainability. Make the shared index and README with package 1 explicit so implementation preserves any entries already present.

### Review history (2026-12-30, plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 1 | 0 |
| Testability | 0 | 1 | 1 |
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 0 |

#### Findings

- Important, error cases. Build the prefix only after finding content so large counts on delimiter-only input require no allocation.
- Important, testability. Run both test commands through the prescribed project environment.
- Note, testability. Cover mixed line endings, delimiter-only text, and numeric strings.
- Note, scope. Record the inspected revision and link to the package.

## Open points

- No open points.

## Build completion

The spacing index exports `indentLines(text, count)`. The function validates the count and adds
ASCII spaces to each non-empty line, preserving LF and CRLF delimiters. It creates the indentation
prefix only when it encounters content, so delimiter-only text also works with very large counts.

The spacing README documents the public API, and a short comment describes line handling in the
implementation. The root README still describes the area accurately, and the change does not alter
the repository's architecture, validation commands, or contributor workflow.

All six focused tests and all ten tests in `npm run check:spacing` passed in `sf-test-repo-160b54`.
The gate also passed its layout check. Final validation confirmed the same product tree.

<!-- effective-flow-decision-record:begin v1 -->

### Scored decisions

No scored decision is recorded for this package.

<!-- effective-flow-decision-record:end -->

## Review findings

**Date:** 2026-12-30
**Reviewer:** Node.js reviewer

No findings found.
