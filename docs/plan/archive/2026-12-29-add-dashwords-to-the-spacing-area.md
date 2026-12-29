# Add dashWords to the spacing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-29-snippets-c2-codex#1
**Base branch:** origin/effective-flow/concept/2026-12-29-snippets-c2-codex

## Approval view

Add `dashWords(text)` to turn snippet titles into readable address segments. Package 1 covers one spacing function, its tests, its export and one README line. Existing functions keep their behavior. The function takes one argument and uses the built-in string and regular expression APIs. Distinct titles can produce the same segment, so uniqueness is outside this package.

## Requirement

Convert a title such as `Hello, big World!` to `hello-big-world` and return an empty string when the input contains no letters or digits. Use the Feature workflow because this adds a new public export.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, concept `2026-12-29-snippets-c2-codex#1`.
- **Original outcome:** Readable address segments from snippet titles with the spacing gate passing.
- **Last evaluated attempt:** None.
- **No-progress count:** 0.
- **Cumulative approach:** The package is scoped to the spacing area. Implementation and gate evidence are pending.
- **Continuation decision:** None.

## Architecture decisions

- Keep transformation local to `areas/spacing` with no dependencies or cross-area imports.
- Interpret letters and digits as Unicode letters and decimal digits. Lowercase the text, extract contiguous runs of those characters, and join the runs with a single ASCII hyphen. This gives repeated separators and surrounding punctuation one consistent treatment.

## Affected files

| File | Description |
| --- | --- |
| `areas/spacing/dash-words.mjs` | Add the named function. |
| `areas/spacing/dash-words.test.mjs` | Assert the package examples and separator behavior. |
| `areas/spacing/index.mjs` | Export `dashWords` alongside `collapse`. |
| `areas/spacing/README.md` | Add one line describing the transformation. |

## Implementation details

1. Lowercase the input string and collect maximal runs of Unicode letters or decimal digits. Return those runs joined with a hyphen, or an empty string when there are no runs.
2. Test the public index export with both concept examples, using punctuation-only input for the empty result. Add a case with repeated separators, a non-ASCII letter and a decimal digit. Add the README line.

## Acceptance criteria

- The spacing index exports `dashWords`. It returns `hello-big-world` for `Hello, big World!` and an empty string for input without letters or digits.
- Separator runs produce one hyphen between words and no hyphens at either edge. Digits and lowercase non-ASCII letters are preserved.
- `npm run check:spacing` passes with the new tests and existing spacing tests.

## Validation plan

Run the prescribed combined gate through `t3-project` in the implementation worktree, using the prepared environment `sf-test-repo-160b54` and a 120-second admission limit. Pass `npm run check:spacing` as direct argv. The gate checks file placement, export and README coverage, then runs the spacing tests.

## Plan review

**Result:** Approved

The review confirmed that the four spacing files, public API checks and combined gate cover package 1. No blocking findings.

## Open points

- No open points.

## Build completion

Added and documented `dashWords` and tested it through the spacing index. The independent implementation review found no issues. The prescribed `npm run check:spacing` gate passed in `sf-test-repo-160b54` with layout validation and all four tests passing.
