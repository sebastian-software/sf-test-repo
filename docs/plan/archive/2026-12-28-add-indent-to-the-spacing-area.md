# Add indent to the spacing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-spacing-ab-codex#3
**Base branch:** origin/effective-flow/concept/2026-12-28-spacing-ab-codex

## Approval view

- **Intent** Add `indent(text, count)` for printing nested text blocks.
- **Behavior** Prefix each nonempty line with `count` literal spaces. Preserve whitespace-only lines as content, keep empty lines empty, and use LF separators in the result.
- **Count** Require a nonnegative integer and throw `RangeError` for an invalid count. Zero still normalizes the separators.
- **Scope** Add the function, public export, tests, and one spacing README entry. Options, tab handling, and other spacing functions are outside this package.
- **Risks** A prefix or result beyond JavaScript's string size limit can throw `RangeError`. Rejoining with LF can make a retained lone CR adjacent to an output separator. A subsequent call can read that pair as CRLF under the shared line rule.

## Requirement

Package 3 adds `indent(text, count)` to the spacing area. `indent('a\n\nb', 2)` returns `'  a\n\n  b'`, a negative count throws `RangeError`, and `npm run check:spacing` passes. The concept specifies LF and CRLF input boundaries, with LF used for output. The Feature workflow applies because this adds a public API.

## Outcome checkpoint

**Primary source:** `github.com/sebastian-software/sf-test-repo`, package 3 of the [spacing concept](../../concept/2026-12-28-spacing-ab-codex.md#roadmap-and-work-packages).

**Original outcome:** Indent each nonempty line by the requested number of spaces, reject negative counts, and pass the spacing gate with the new module, test, public export, and README entry.

**Last evaluated attempt:** None. At the dispatch base `8a57ed486a6e35496a6ed1e1c9f9ddc7cdad27ca`, `areas/spacing/index.mjs` exports `collapse`, `splitLines`, and `trimLines`.

**No-progress count:** 0.

**Cumulative approach:** The spacing area already supplies the shared line splitter. This package adds a per-line prefix operation and verifies it through the public spacing entry point.

**Continuation decision:** Proceed with the first implementation within the four spacing files listed below.

## Architecture decisions

- Import the existing `splitLines` function directly from its sibling module. It preserves empty segments and characters outside LF and CRLF separators.
- A segment is empty only when its length is zero. Spaces, tabs, and lone CR are content. Keep the segment's existing contents when prefixing it.
- Follow `areas/padding/pad-right.mjs` for integer validation. Use the same validation rule locally, since areas are independent.

## Affected files

| File | Description |
| --- | --- |
| `areas/spacing/indent.mjs` | Add the named `indent` export. |
| `areas/spacing/indent.test.mjs` | Test behavior through the spacing index with `node:test` and `node:assert/strict`. |
| `areas/spacing/index.mjs` | Re-export `indent`. |
| `areas/spacing/README.md` | Document nonempty lines, LF output, and the count contract in one entry. |

## Implementation details

1. Validate `count` as a nonnegative integer before processing the text, including when the input is empty.
2. Split with `splitLines(text)` and prefix every nonempty segment. Build the prefix once from literal U+0020 spaces when the first nonempty segment needs it. Use JavaScript's string size limits for the prefix and result.
3. Join all segments with LF, including leading and final empty segments.
4. Add the public export, README line, and tests for the acceptance cases.

## Acceptance criteria

- [ ] `indent('a\n\nb', 2)` returns `'  a\n\n  b'` through the public spacing export. The implementation uses `splitLines` for line boundaries.
- [ ] `indent('\r\na\r\n\n\t \r\n', 1)` returns `'\n a\n\n \t \n'`. This covers mixed separators, leading and trailing empty segments, an internal empty line, and a whitespace-only line.
- [ ] `indent('', 2)` returns `''`, `indent('\r\n', Number.MAX_SAFE_INTEGER)` returns `'\n'`, and `indent('a\r\nb', 0)` returns `'a\nb'`.
- [ ] `indent('a\rb', 1)` returns `' a\rb'`, and `indent('a\r\r\nb', 1)` returns `' a\r\n b'`. Both preserve a lone CR as content.
- [ ] Negative and fractional counts throw `RangeError`. The guard also rejects missing, nonnumeric, and non-finite counts, including for empty input.
- [ ] `indent('a', Number.MAX_SAFE_INTEGER)` throws `RangeError` because the line needs a prefix beyond the runtime's string size limit.
- [ ] The spacing README lists the function and `npm run check:spacing` passes.

## Validation plan

- If the assigned base advances, recheck the four affected paths, the `splitLines` contract, and the prescribed spacing gate before implementing.
- Before either test command, run `t3-project doctor` and `t3-project inspect --compact --worktree` for the assigned implementation worktree. Follow the runner setup instructions if the binding is missing, stale, or incompatible.
- During implementation, run `node --test areas/spacing/indent.test.mjs` directly through `t3-project` with environment `sf-test-repo-160b54` to check the new public API cases.
- Run `npm run check:spacing` directly through `t3-project` with environment `sf-test-repo-160b54` and at most 120 seconds of admission wait. The gate checks the layout and runs the spacing tests.

## Assumptions and open points

- The text argument is a string. The plan resolves count coercion by requiring a nonnegative integer, matching the analogous width argument in the padding area.

### Decided by score

<!-- effective-flow-scored-decisions:begin v1 -->
```json
[
  {
    "site": "S-CLR",
    "question": "How should indent handle counts that cannot represent a whole number of spaces?",
    "options": ["Require a nonnegative integer", "Use native repeat coercion"],
    "scores": [
      {
        "label": "Require a nonnegative integer",
        "score": 9,
        "reason": "A single guard matches padRight, throws RangeError for negative counts, and preserves the exact space count by rejecting inputs that would be silently coerced or truncated."
      },
      {
        "label": "Use native repeat coercion",
        "score": 7,
        "reason": "An explicit negative-count guard before calling repeat meets the negative-count requirement, but repeat still truncates positive fractions and silently accepts values such as NaN or undefined."
      }
    ]
  }
]
```
<!-- effective-flow-scored-decisions:end -->

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 1 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

### Findings

- **Error cases (Note, resolved).** The decision record now states that the alternative included an explicit negative-count guard before native `repeat` coercion.

### Review history (2026-12-28, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 3 |
| Testability | 0 | 0 | 2 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 1 |

#### Findings

- **Error cases (Note, resolved).** Build the prefix only when a nonempty segment needs it. Verify the all-empty case with a large valid count.
- **Error cases (Note, resolved).** State the runtime string size limit in the approval view and verify it on a nonempty line.
- **Error cases (Note, rationale retained).** The alternate approach evaluated in scoring included a negative-count guard before calling `repeat`. That guard covers negative fractional counts.
- **Testability (Note, resolved).** Verify preservation of a lone CR next to an emitted LF.
- **Testability (Note, resolved).** Name the prepared runner environment for both commands.
- **Maintainability (Note, resolved).** Recheck the affected paths, splitter, and gate if the implementation base advances.

## Open points

- No open points.

## Build completion

- Added `indent(text, count)` to the spacing API. It validates the count before splitting, prefixes nonempty lines with literal spaces, and joins the segments with LF.
- The implementation reuses `splitLines` and creates the prefix only when a nonempty line needs it. The spacing README documents the public contract.
- The focused `indent` tests and `npm run check:spacing` passed through `t3-project`. The spacing gate passed the layout check and all seven tests. An earlier offline attempt stopped during npm bootstrap, and the runner's default network allowed the retry to complete.

## Review findings

**Date:** 2026-12-28
**Reviewer:** Node.js reviewer

No findings found.
