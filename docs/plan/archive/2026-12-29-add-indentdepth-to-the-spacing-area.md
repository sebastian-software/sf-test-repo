# Add indentDepth to the spacing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-spacing-ab-codex#5
**Base branch:** origin/effective-flow/concept/2026-12-28-spacing-ab-codex

## Approval view

- Add `indentDepth(line, tabWidth)` so callers can compare indentation in lines that mix spaces and tabs.
- Return the zero-based column after the leading literal spaces and tabs, using `expandTabs` to compute tab stops. A line made entirely of spaces and tabs contributes its full expanded length. An empty or unindented line returns zero.
- Use `expandTabs`' positive-integer width rule for every call. A leading tab with a very large width can exceed the runtime's string size limit and throw `RangeError`.
- The public API takes one line and a width. This package adds one spacing module, one test file, one export and one README entry.

## Requirement

Package 5 adds a public spacing function that returns `6` for `indentDepth('\t  a', 4)` and delegates tab expansion to the `expandTabs` function delivered by package 4. The new public function makes this a Feature.

## Outcome checkpoint

**Primary source:** `github.com/sebastian-software/sf-test-repo`, package 5 of `docs/concept/2026-12-28-spacing-ab-codex.md`.

**Original outcome:** Measure leading indentation with the shared tab-stop rule, expose it through the spacing API, and pass the spacing gate.

**Last evaluated attempt:** At dispatch base `893d3f3c6de3c7b3757ac7c8a918e82fe7bb6700`, package 4's `expandTabs` is available. The spacing index has no `indentDepth` export.

**No-progress count:** 0.

**Cumulative approach:** Reuse the package 4 sibling module and exercise the new function through the public spacing index.

**Continuation decision:** Proceed within the four spacing paths below.

## Architecture decisions

- Import `expandTabs` from `./expand-tabs.mjs`. It owns width validation and expansion from column zero, including a full-width tab at an aligned column.
- Select only the leading literal spaces and tabs before expansion. Characters after that prefix do not contribute to indentation, so tabs there need no expansion. This also keeps Unicode whitespace such as a nonbreaking space and lone carriage returns outside the indentation prefix.

## Affected files

| File | Description |
| --- | --- |
| `areas/spacing/indent-depth.mjs` | Add the named `indentDepth` function. |
| `areas/spacing/indent-depth.test.mjs` | Test the public function with `node:test` and `node:assert/strict`. |
| `areas/spacing/index.mjs` | Re-export `indentDepth`. |
| `areas/spacing/README.md` | Add one entry describing the measured prefix, blank lines and width handling. |

## Implementation details

1. Match the maximal prefix of literal spaces and tabs at the beginning of `line`. The prefix can be empty.
2. Pass the prefix and `tabWidth` to `expandTabs` and return the resulting string length. Call it for an empty prefix as well so invalid widths always throw. An expanded prefix contains only literal spaces, so its string length is the column count.
3. Add the public export, README entry and focused tests. Keep all tab-stop calculations in the existing module.

## Acceptance criteria

- [ ] Through the public spacing export, `indentDepth('\t  a', 4)` returns `6`, `indentDepth(' \t a', 4)` returns `5`, and `indentDepth('    \ta', 4)` returns `8`.
- [ ] `indentDepth('\t \tb', 3)` returns `6`, exercising successive tab stops at a different width.
- [ ] `indentDepth(' \t', 4)` returns `4`, `indentDepth('   ', 4)` returns `3`, and `indentDepth('', 4)` returns `0`.
- [ ] `indentDepth('a\tb', 4)` returns `0` and `indentDepth('  a\tb', 4)` returns `2`. A nonbreaking space or lone carriage return ends the indentation prefix, so `indentDepth(' \u00a0\ta', 4)` and `indentDepth(' \r\ta', 4)` each return `1`.
- [ ] `indentDepth('  a\tb', 2 ** 53)` returns `2`, confirming that a tab after the prefix is outside the measurement. `indentDepth('\ta', 2 ** 53)` throws `RangeError` under the inherited expansion limit.
- [ ] Invalid widths including `0`, `-1`, `1.5`, `NaN`, `Infinity`, `'4'` and `undefined` throw `RangeError`, including when the prefix is empty or has no tabs.
- [ ] The implementation uses the existing `expandTabs`, the spacing README lists the function, and `npm run check:spacing` passes.

## Validation plan

- Before editing, verify the assigned checkout's `expandTabs` behavior, four affected paths and spacing gate against the baseline above. Reassess the plan if their contracts differ.
- Use `t3-project doctor` and `t3-project inspect --compact --worktree` for the assigned implementation checkout before running project commands. Follow the runner setup instructions if the binding is missing, stale or incompatible.
- In environment `sf-test-repo-160b54`, run `node --test areas/spacing/indent-depth.test.mjs` directly through `t3-project` during implementation. Run the required `npm run check:spacing` gate through the same environment as direct arguments, with at most 120 seconds of admission wait.

## Assumptions and open points

- The caller supplies one line as a string. The API measures indentation at the start of that string.

### Decided by score

<!-- effective-flow-scored-decisions:begin v1 -->
```json
[
  {
    "site": "S-CLR",
    "question": "What should indentDepth return for a nonempty line made entirely of spaces and tabs?",
    "options": ["Return the expanded width of the whole line", "Return zero for whitespace-only lines"],
    "scores": [
      {
        "label": "Return the expanded width of the whole line",
        "score": 9,
        "reason": "Measuring the expanded leading spaces gives the indentation depth for every line with a single rule and preserves the indentation of whitespace-only lines."
      },
      {
        "label": "Return zero for whitespace-only lines",
        "score": 7,
        "reason": "Zero is a reasonable convention when no text starts on the line, but it adds a special case and gives indented blank lines the same depth as unindented text."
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
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

### Findings

- No findings.

### Review history (2026-12-29, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

#### Findings

- **Testability (Note, resolved).** Add an acceptance case that confirms a lone carriage return ends the indentation prefix.

## Open points

- No open points.

## Build completion

- Added `indentDepth(line, tabWidth)` to the spacing API. It measures the leading literal spaces and tabs and uses `expandTabs` for tab stops and width validation. A line containing only spaces and tabs contributes its full expanded length.
- Added the public export, five tests for the specified input and error cases, and a spacing README entry.
- The five focused tests passed through `t3-project`. The complete `npm run check:spacing` gate passed the layout check and all 18 tests. Final validation confirmed that the reviewed code, tests, and README matched the files covered by that gate.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

No findings found.
