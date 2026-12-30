# Shorten a line to a fixed width

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-30-blocks-p8-codex#2
**Base branch:** origin/effective-flow/concept/2026-12-30-blocks-p8-codex

## Approval view

- **Intent** Add `shorten(line, width)` to the wrapping area so callers can fit text into a list.
- **Behavior** Keep the first `width` Unicode code points and return a line that fits as given. Throw a `RangeError` when the width fails the positive-integer check.
- **Scope** Add the function, its tests, its export and one README entry. It takes two arguments and stands alone. The edits to existing files are limited to the export and README entry.
- **Verification** Pass `npm run check:wrapping`.
- **Risk** Slicing by UTF-16 code unit could split a supplementary character. Test truncation with a supplementary code point at the cutoff.

## Requirement

Provide a standalone function that cuts a single line to a positive integer width. This is a feature because it adds a public export to the wrapping area.

## Outcome checkpoint

**Primary source:** Work package 2 of `docs/concept/2026-12-30-blocks-p8-codex.md` in `sebastian-software/sf-test-repo`.  
**Original outcome:** A long line fits in a list. A line that fits is returned as given, and widths below one or fractional widths throw a `RangeError`.  
**Last evaluated attempt:** None. The plan was checked against `88f9937` on 2026-12-30.  
**No-progress count:** 0.  
**Cumulative approach:** Add one wrapping function and verify the wrapping area gate.  
**Continuation decision:** None.

## Architecture decisions

- Follow the positive-integer width check and code-point counting already used by `hardWrap` in `areas/wrapping/hard-wrap.mjs`. Keep `shorten` independent.

## Affected files

| File | Description |
|---|---|
| `areas/wrapping/shorten.mjs` | Define and export `shorten(line, width)`. |
| `areas/wrapping/shorten.test.mjs` | Exercise the new behavior with Node’s test runner through the public area export. |
| `areas/wrapping/index.mjs` | Re-export `shorten`. |
| `areas/wrapping/README.md` | Add one line documenting the function. |

## Implementation details

1. Validate `width` at entry using the positive-integer rule from `hardWrap`.
2. Walk the string by code point until it ends or reaches `width`. Use the resulting string offset to return the prefix.
3. Add the public export, tests and README entry.

## Acceptance criteria

- [ ] `shorten('abcdef', 4)` returns `'abcd'`, exact-width and shorter lines are returned as given, and a valid width with an empty line returns an empty string.
- [ ] `shorten('a😀b', 2)` returns `'a😀'`.
- [ ] Widths below one, fractional widths and numeric strings throw a `RangeError`. An invalid width also throws when the line is empty.
- [ ] The public export and README entry are present, and `npm run check:wrapping` passes.

## Validation plan

- Run the wrapping gate in the background after the worktree preflight using `t3-project exec --environment sf-test-repo-160b54 --worktree <implementation-checkout> --max-wait 120 --timeout 120 -- npm run check:wrapping`. Allow at least 10 minutes at the invoking tool for admission, execution and cleanup, then wait for the exit status. The gate checks the layout and runs the wrapping tests.

## Assumptions and open points

- The input is a single string line. Code-point counting follows the concept and the existing wrapping function.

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
| Maintainability | 0 | 0 | 0 |

### Findings

- **Testability, Note.** Specified background execution and an outer invocation timeout for the wrapping gate.
- **Scope, Note.** Added the required gate and the limit on edits to existing files to the approval view.

### Review history (2026-12-30, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 1 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 2 |

#### Findings

- **Error cases, Note.** Added coverage for a numeric-string width and for validation with an empty line.
- **Testability, Note.** Added a finite runner execution timeout to the validation command.
- **Maintainability, Note.** Specified that iteration stops at the cutoff so the function can return a short prefix without scanning the remainder.
- **Maintainability, Note.** Added the reviewed commit and planning date to identify the baseline.

## Open points

- No open points.

## Build completion

- Implemented and exported `shorten(line, width)` in the wrapping area. It validates the width before iterating and stops at the Unicode code-point cutoff.
- Added public-export tests for truncation, fitting and empty lines, supplementary characters, and invalid widths. Documented the export in the area README.
- `npm run check:wrapping` exited 0 in `sf-test-repo-160b54`. The layout check and all four tests passed.
- Independent review found no issues in the four wrapping files.

<!-- effective-flow-decision-record:begin v1 -->

### Scored decisions

No scored decision is recorded for this package.

<!-- effective-flow-decision-record:end -->
