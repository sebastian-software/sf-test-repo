# Add trimEnds to the spacing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-30-blocks-p8-codex#1
**Base branch:** origin/effective-flow/concept/2026-12-30-blocks-p8-codex

## Approval view

- Add `trimEnds(text)` to remove trailing ASCII spaces and tabs from LF- and CRLF-delimited lines, including a final line without a separator.
- Preserve leading and interior whitespace on lines with content, as well as line endings.
- Limit the change to the new spacing function, its tests, its export and one README entry.
- Test mixed line endings and whitespace-only lines to catch accidental changes to the text structure.

## Requirement

Developers storing pasted text need to remove invisible differences at the ends of lines. Add a standalone spacing function that accepts a string and removes only trailing ASCII spaces and tabs on each line, including the final line.

## Outcome checkpoint

**Primary source:** Work package 1 of `docs/concept/2026-12-30-blocks-p8-codex.md` in `github.com/sebastian-software/sf-test-repo`, targeting `origin/effective-flow/concept/2026-12-30-blocks-p8-codex`.
**Original outcome:** Remove trailing spaces and tabs while preserving leading whitespace and returning an empty string for empty input. The spacing area gate passes.
**Last evaluated attempt:** None.
**No-progress count:** 0.
**Cumulative approach:** One standalone export with focused tests and a usage description. On 2026-12-30, the planning checkout was at `88f9937` with clean spacing and gate files. Implementation and gate execution are pending.
**Continuation decision:** None.

## Architecture decisions

- Use the existing spacing area entry point. The function lives in its own ES module and takes a single string argument.
- Identify LF and CRLF separators in the original input and copy them unchanged. Treat a bare CR and other characters as line content. A line containing only ASCII spaces and tabs becomes empty and keeps its separator.

## Affected files

| File | Description |
|---|---|
| `areas/spacing/trim-ends.mjs` | Define and export `trimEnds(text)`. |
| `areas/spacing/trim-ends.test.mjs` | Assert the public export's behavior with Node's test runner. |
| `areas/spacing/index.mjs` | Re-export `trimEnds` from its module. |
| `areas/spacing/README.md` | Add one line describing the function. |

## Implementation details

### Approach

1. Process each line up to its separator, including the final unterminated line. Scan backward from the end of its content over ASCII spaces and tabs, then keep the prefix and original separator. A long run of interior spaces should require at most a single pass over those characters.
2. Wire the export and README entry into the spacing area without altering the existing spacing function.
3. Use `node:test` and strict assertions to exercise the entry point with the cases below.

### Edge cases

- Empty input returns an empty string. A line made entirely of ASCII spaces and tabs becomes empty.
- Preserve blank lines and terminal newlines, even when LF and CRLF appear in the same string.
- Preserve tabs or spaces before and within a line with content, plus characters such as non-breaking spaces and emoji.

## Acceptance criteria

- [ ] `trimEnds` is available from the spacing index and documented in the spacing README. The spacing gate passes with assertions for the following behavior.
  - `trimEnds('a  \nb\t')` returns `'a\nb'` and `trimEnds('')` returns `''`.
  - Leading and interior whitespace on lines with content stays in place. A line made entirely of ASCII spaces and tabs becomes empty. Non-breaking spaces and emoji are preserved.
  - `trimEnds('a \t\r\n \t\nb\t\n')` returns `'a\r\n\nb\n'`. `trimEnds('a  \r \n')` returns `'a  \r\n'` because the bare CR in the input is line content.

## Validation plan

- Run `node --test areas/spacing/trim-ends.test.mjs` through the project runtime for focused feedback.
- Run the prescribed `npm run check:spacing` gate via `t3-project` in `sf-test-repo-160b54` with a 120-second admission limit. Pass the gate as direct command arguments.

## Plan review

**Result:** Approved

### Summary

The deep review confirmed the scope and spacing gate. Two findings were resolved in the plan.

### Findings

- Public contract and acceptance (Important). Specified the supported separators and added exact input and output examples for mixed line endings and a bare CR.
- Planning baseline (Note). Recorded the checked revision and working tree state.

### Review history (2026-12-30, plan)

Result at that time: Approved

#### Summary

The internal review checked the standalone spacing export, project layout and the required gate.

#### Findings

- Edge cases and testability (Note). Make separator and ASCII whitespace coverage explicit.
- Planning baseline (Note). Record the planning revision so the implementation can check for drift.

## Open points

- No open points.

## Build completion

`trimEnds(text)` is exported from the spacing area and documented in its API list. It scans each line for trailing ASCII spaces and tabs, preserving LF and CRLF separators and treating bare CR as content.

The focused test file passed all three tests. The prescribed `npm run check:spacing` gate passed the layout check and all four spacing tests in `sf-test-repo-160b54`.

Independent Node.js review found no issues in the implementation, tests, export, or documentation.

<!-- effective-flow-decision-record:begin v1 -->

### Scored decisions

No scored decision is recorded for this package.

<!-- effective-flow-decision-record:end -->
