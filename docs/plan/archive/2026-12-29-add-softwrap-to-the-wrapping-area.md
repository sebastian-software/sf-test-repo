# Add softWrap to the wrapping area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-wrapping-d-claude#1
**Base branch:** origin/effective-flow/concept/2026-12-28-wrapping-d-claude

## Approval view

- **Intent:** The `wrapping` area gets `softWrap(text, width)`, which breaks a paragraph between words so that no word is cut, with its test file, its export in `index.mjs` and its line in the area's `README.md`.
- **Requirement IDs:** none; the project has no capability specs.
- **Non-goals:** no hyphenation, no options, no change to `hardWrap`.
- **Decisions:**
  - A word longer than the width stays whole on a line of its own (from the concept).
  - Every run of whitespace in the text, line breaks included, counts as one gap between words; the text is one paragraph.
  - The width counts characters the way `hardWrap` does, and an invalid width throws the same `RangeError`.
- **Risks:** a word longer than the width makes its line longer than the width; several paragraphs in one text run together.
- **Checks:** `npm run check:wrapping`.

## Requirement

Work package 1 of `docs/concept/2026-12-28-wrapping-d-claude.md`: `hardWrap`, the only function of the area, cuts words in the middle, so its result is hard to read in a terminal. Developers who print help texts need a paragraph wrapped at the width of the terminal without cut words.

The recommendation is Feature, because the package adds a new public function.

## Outcome checkpoint

**Primary source:** work package 1 of the concept `2026-12-28-wrapping-d-claude` in `sebastian-software/sf-test-repo`.
**Original outcome:** `softWrap(text, width)` meets the "Done when" of the package, within the concept's non-goals.
**Last evaluated attempt:** none.
**No-progress count:** 0
**Cumulative approach:** none yet; one new function with its test.
**Continuation decision:** none needed.

## Architecture decisions

- `softWrap` gets its own file and imports nothing, as `AGENTS.md` requires for areas. It shares no helper with `hardWrap`: the only common part is the one-line width check.
- The width is checked like in `hardWrap`: anything but an integer of at least 1 throws a `RangeError`, also for an empty text.
- Characters are counted by code point, as `hardWrap` does, so both functions of the area measure the same width.
- Whitespace is matched with the same class that `collapse` in `areas/spacing/` uses (`\s`), written anew because an area imports nothing from another area.

## Affected files

| File | Description |
|---|---|
| `areas/wrapping/soft-wrap.mjs` | new: the function `softWrap` with a one-line comment above it |
| `areas/wrapping/soft-wrap.test.mjs` | new: the tests of the function |
| `areas/wrapping/index.mjs` | export `softWrap` |
| `areas/wrapping/README.md` | one line about `softWrap(text, width)` |

## Implementation details

### Approach

1. Create `areas/wrapping/soft-wrap.mjs` with the exported function `softWrap(text, width)`. It checks the width first, then splits the text into words at every run of whitespace and ignores empty words.
2. Fill the lines greedily: a word joins the current line when the line, one space and the word together have at most `width` characters; otherwise it starts a new line. The first word always starts the first line, without an empty line before it. Return the lines joined with `\n`.
3. Create `areas/wrapping/soft-wrap.test.mjs` in the style of `hard-wrap.test.mjs`, covering the acceptance criteria.
4. Add the export to `areas/wrapping/index.mjs` and the line about `softWrap(text, width)` to `areas/wrapping/README.md`. It says that the function breaks one paragraph between words, that a longer word stays whole and that every run of whitespace, line breaks included, counts as one gap.

### Edge cases

- A word longer than the width stands alone on its line, also as the first or last word, and no empty line appears beside it.
- A line that is exactly `width` characters long is not broken.
- An empty text or one of only whitespace returns `''`.
- Runs of spaces, tabs and line breaks between words become one space or one line break; whitespace at both ends disappears.
- A character outside the basic plane, such as an emoji, counts as one character.

## Acceptance criteria

- [ ] `softWrap('one two three', 7)` returns `'one two\nthree'`.
- [ ] A word longer than the width stands alone on its line: `softWrap('a longword b', 4)` returns `'a\nlongword\nb'`, `softWrap('longword b', 4)` returns `'longword\nb'` and `softWrap('a longword', 4)` returns `'a\nlongword'`.
- [ ] A width of `0`, `-1` or `1.5` throws a `RangeError`, also for an empty text.
- [ ] `softWrap('', 4)` and `softWrap(' \n ', 4)` return `''`.
- [ ] Whitespace is normalized: `softWrap('  one \n\t two ', 7)` returns `'one two'`.
- [ ] Characters are counted by code point: `softWrap('😀 😀', 3)` returns `'😀 😀'`.
- [ ] `areas/wrapping/soft-wrap.test.mjs` covers each criterion above, and `npm run check:wrapping` passes.

## Validation plan

- While working: `node --test areas/wrapping/soft-wrap.test.mjs`.
- Complete gate of the change: `npm run check:wrapping`, started directly as `AGENTS.md` says. It checks the layout (test file, export and `README.md` line) and runs all tests of the area, the existing `hardWrap` test included.

## Assumptions and open points

- Verified in the code: the layout rules in `tools/check.mjs`, the width check and character count of `hardWrap`, and the whitespace class of `collapse`.
- Assumption: the display width of wide characters in a terminal is out of scope, because `hardWrap` counts characters too.
- Assumption: a non-breaking space separates words like any other whitespace, as in `collapse`.

### Decided by score

<!-- effective-flow-scored-decisions:begin v1 -->
```json
[{ "site": "S-CLR", "question": "How does softWrap treat whitespace that is already in the text?", "options": ["Normalize all whitespace", "Keep line breaks", "Spaces only"], "scores": [{ "label": "Normalize all whitespace", "score": 9, "reason": "Fits the single paragraph of the concept and matches collapse() with the smallest code; unlike Keep line breaks it reflows text that is already wrapped without a per-line pass." }, { "label": "Keep line breaks", "score": 5, "reason": "Useful for several paragraphs, but goes beyond the one paragraph of the concept and needs a per-line loop and more tests." }, { "label": "Spaces only", "score": 3, "reason": "Equally small, but a line break that counts as a word character makes the width of the visible lines wrong." }] }]
```
<!-- effective-flow-scored-decisions:end -->

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

### Findings

- No findings. Checked: agreement with the work package, every example of the acceptance criteria against the approach, the claims about the existing code, the gate and the approval view.

### Review history (2026-12-29, plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 1 | 0 |
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 1 |

#### Findings

- Testability, Important: the criteria did not cover a longer word at the start or end of the text, and the approach did not say how the first word is handled. Adjusted: both cases are criteria, and the first word starts the first line without an empty line before it.
- Maintainability, Note: the planned `README.md` line did not say that line breaks in the text are not kept. Adjusted: the line names it.
- Scope, Note: the approval view did not name the test file, the export and the `README.md` line. Adjusted: the intent names them.

## Open points

- No open points.

## Build completion

**Requirement:** implemented as planned: `softWrap(text, width)` breaks one paragraph between words and leaves a longer word whole.

**Architecture decisions:** as planned. The function has its own file without imports, checks the width before the text, splits at `\s+` and counts characters by code point.

**Affected files:**

- `areas/wrapping/soft-wrap.mjs`: the function with its comment.
- `areas/wrapping/soft-wrap.test.mjs`: six tests, one for each behavior in the acceptance criteria.
- `areas/wrapping/index.mjs`: the export.
- `areas/wrapping/README.md`: the line about the function.

**Implementation details:** the lines are filled greedily; a word joins the current line when the joined line has at most `width` characters. `hardWrap`, the other areas and `tools/` are unchanged.

**Test results:** `npm run check:wrapping` passed with exit code 0 on the final code: layout ok, 7 of 7 tests, the existing `hardWrap` test included.

**Documentation:** the area's `README.md` and the comment above the function are updated. The root `README.md` and `AGENTS.md` need no change.

**Pending post-merge criteria:** none.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

### Summary

| Status | Count |
|---|---:|
| Fixed | 1 |
| Open / Not implemented | 0 |

One further note was closed without a change: `softWrap` counts the current line again for every word, which does not matter at terminal widths.
