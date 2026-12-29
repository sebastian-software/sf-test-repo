# Add expandTabs to the spacing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-spacing-ab-codex#4
**Base branch:** origin/effective-flow/concept/2026-12-28-spacing-ab-codex

## Approval view

- Add `expandTabs(text, tabWidth)` for rendering aligned plain text where tabs are unsupported.
- Replace each tab with enough spaces to reach the next stop, including a full width at an aligned column. Count ordinary text by Unicode code point and start each line at column zero.
- Accept positive integer widths and throw `RangeError` for invalid widths. Use the shared LF and CRLF line rule and join output lines with LF.
- Add one spacing module, one test file, one export and one README entry. Terminal display widths, options and behavior changes to other spacing functions are outside this package.
- Very large expansions can exceed JavaScript's string size limit and throw `RangeError`.
- A retained lone carriage return can land immediately before an emitted LF. A later call reads that pair as a CRLF separator under the shared line rule.

## Requirement

Package 4 adds `expandTabs(text, tabWidth)` to the spacing area. At width four, `'a\tb'` becomes `'a   b'` and `'abcd\tb'` becomes `'abcd    b'`. The package is a Feature because it adds a public function.

## Outcome checkpoint

**Primary source:** `github.com/sebastian-software/sf-test-repo`, package 4 of `docs/concept/2026-12-28-spacing-ab-codex.md`.

**Original outcome:** Replace every tab with spaces up to the next tab stop, preserving other content under the shared line rule. Deliver the module, test, export and README entry, and pass the spacing gate.

**Last evaluated attempt:** None in this package ledger. At dispatch base `11fe675a38c2bca27d4e83eb0b815b266b40d140`, the shared `splitLines` module is available and the spacing index has no `expandTabs` export.

**No-progress count:** 0.

**Cumulative approach:** Reuse the spacing area's line splitter. The new function owns tab expansion and is exercised through the spacing index.

**Continuation decision:** Proceed within the four spacing paths listed below.

## Architecture decisions

- Import `splitLines` from its sibling module. It preserves empty segments and lone carriage returns as content.
- Validate the width with the same positive-integer rule as `hardWrap`. Every input uses that rule, including text with no tabs.
- Count one column per non-tab Unicode code point, consistent with the library's width functions. Use JavaScript string iteration so astral code points count once.

## Affected files

| File | Description |
| --- | --- |
| `areas/spacing/expand-tabs.mjs` | Add the named `expandTabs` export. |
| `areas/spacing/expand-tabs.test.mjs` | Test the public function with `node:test` and `node:assert/strict`. |
| `areas/spacing/index.mjs` | Re-export `expandTabs`. |
| `areas/spacing/README.md` | Add one entry that states the tab stop, width and line rules. |

## Implementation details

1. Validate `tabWidth` before processing the string. Throw `RangeError` when it is missing, nonnumeric, non-finite, fractional, zero or negative.
2. Split the input with `splitLines`. For each segment, start at column zero and walk its code points. Copy ordinary text and advance one column per code point. At a tab, emit `tabWidth - (column % tabWidth)` literal spaces and advance by that number.
3. Join the expanded segments with LF, preserving the position of empty segments and copying lone carriage returns as content. Let native string size limits apply to very large expansions.
4. Add the public export, README entry and focused tests.

## Acceptance criteria

- [ ] `expandTabs('a\tb', 4)` returns `'a   b'` and `expandTabs('abcd\tb', 4)` returns `'abcd    b'` through the public spacing export.
- [ ] `expandTabs('a\t\tb\tc', 4)` returns `'a       b   c'`, and `expandTabs('\ttext', 1)` returns `' text'`.
- [ ] `expandTabs('abc\r\n\tb\n\nq\t\r\n', 4)` returns `'abc\n    b\n\nq   \n'`. The implementation uses `splitLines` and resets columns after each separator.
- [ ] `expandTabs('', 4)` returns `''`, `expandTabs('a\r\nb', 4)` returns `'a\nb'`, and `expandTabs('a\r\tb', 4)` returns `'a\r  b'`.
- [ ] `expandTabs('\t\r\r\nb', 4)` returns `'    \r\nb'`, retaining the lone carriage return before the emitted LF.
- [ ] `expandTabs('😀\tb', 4)` returns `'😀   b'`.
- [ ] Width values `0`, `-1`, `1.5`, `NaN`, `Infinity`, `'4'` and `undefined` each throw `RangeError` with valid string input, including empty input.
- [ ] `expandTabs('a\r\nb', 2 ** 53)` returns `'a\nb'`, confirming that a positive integer width outside the safe integer range is accepted. Using that width with `'\t'` throws `RangeError` because the expansion exceeds the runtime's string size limit.
- [ ] The spacing README lists the function and `npm run check:spacing` passes.

## Validation plan

- If the assigned base advances, recheck the four affected paths, the shared line splitter and the prescribed spacing gate before changing code.
- Use `t3-project doctor` and `t3-project inspect --compact --worktree` for the assigned implementation checkout before running project commands. Follow the runner setup instructions if the binding is missing, stale or incompatible.
- Run `node --test areas/spacing/expand-tabs.test.mjs` directly through `t3-project` in environment `sf-test-repo-160b54`.
- Run `npm run check:spacing` directly through `t3-project` in environment `sf-test-repo-160b54` with at most 120 seconds of admission wait. This verifies layout and all spacing tests.

## Assumptions and open points

- The text argument is a string. Column counting measures code points, so combining marks and other code points each advance one column.

### Decided by score

<!-- effective-flow-scored-decisions:begin v1 -->
```json
[
  {
    "site": "S-CLR",
    "question": "Which tabWidth values should expandTabs accept?",
    "options": ["Require a positive integer", "Apply native number coercion before validating a positive integer"],
    "scores": [
      {
        "label": "Require a positive integer",
        "score": 10,
        "reason": "Direct validation meets the tab-stop requirements with the smallest change and follows how `indent` validates its numeric argument."
      },
      {
        "label": "Apply native number coercion before validating a positive integer",
        "score": 5,
        "reason": "Coercion produces valid tab stops after validation but also accepts inputs such as `'4'` and `true` without a caller need identified in the concept."
      }
    ]
  },
  {
    "site": "S-CLR",
    "question": "How should expandTabs count columns occupied by non-tab text?",
    "options": ["Count UTF-16 code units", "Count Unicode code points"],
    "scores": [
      {
        "label": "Count UTF-16 code units",
        "score": 5,
        "reason": "This satisfies the concept’s examples, but an astral character would add two columns and produce different padding from the library’s existing width functions."
      },
      {
        "label": "Count Unicode code points",
        "score": 9,
        "reason": "A plain string loop counts one column per code point without extra dependencies or allocations and matches the width convention already used by padRight and hardWrap."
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
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 1 | 0 |
| Maintainability | 0 | 0 | 0 |

### Findings

- **Scope (Important, resolved).** The approval view names how a later call treats a retained lone carriage return immediately before an emitted LF.
- **Testability (Note, resolved).** The large-width case verifies the positive-integer rule beyond the safe integer range without allocating padding.

### Review history (2026-12-29, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 1 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 1 |

#### Findings

- **Error cases (Note, resolved).** Add acceptance cases for a valid large width with and without a tab.
- **Testability (Note, resolved).** Cover the retained carriage return immediately before an emitted LF.
- **Maintainability (Note, resolved).** Verify the spacing gate if the implementation base advances.

## Open points

- No open points.

## Build completion

- Added `expandTabs(text, tabWidth)` to the spacing API. It validates the width before processing text, uses `splitLines`, and counts Unicode code points to reach the next tab stop on each line.
- Added public-export tests and documented tab stops, line handling, and string-size limits in the spacing README.
- The focused test passed all six cases through `t3-project`. The complete `npm run check:spacing` gate passed the layout check and all 13 tests after the README correction.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

### Summary

| Status | Count |
|---|---:|
| Fixed | 1 |
| Open / Not implemented | 0 |
