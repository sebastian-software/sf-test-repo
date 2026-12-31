# Add mirror(text) to the shuffle area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-31-word-count#2
**Base branch:** origin/effective-flow/concept/2026-12-31-word-count

## Approval view

- **Intent:** Puzzle authors can turn a text around without losing a character: a new function `mirror(text)` in the `shuffle` area returns the characters of a text in reverse order.
- **Affected requirements:** none. No capability spec covers the `shuffle` area.
- **Non-goals:** No options, no second argument and no random order. No change to `rotate`, to `sampling.json`, to `tools/` or to another area. `scramble(text)` is work package 4.
- **Decisions:** A character is a Unicode code point, as in `rotate`, so an emoji made of one code point stays whole. The invariant is that mirroring twice gives the text back.
- **Risks:** A character made of several code points, such as a letter with a separate combining accent, is not kept together. The gate of `shuffle` runs for about 40 minutes.

## Requirement

Work package 2 of the concept `docs/concept/2026-12-31-word-count.md`: a text turned around without losing a character. Today puzzle authors reverse texts by hand and lose characters.

The package is done when `mirror('abc')` returns `cba`, an empty text returns an empty string, the invariant checks that mirroring twice gives the text back, and `npm run check:shuffle` passes.

The workflow is Feature because the package adds a new public function; no existing behavior changes.

## Outcome checkpoint

**Primary source:** work package 2 of `docs/concept/2026-12-31-word-count.md` in `github.com/sebastian-software/sf-test-repo`
**Original outcome:** `mirror(text)` returns the characters of a text in reverse order without losing one, within the area `areas/shuffle/`.
**Last evaluated attempt:** none
**No-progress count:** 0
**Cumulative approach:** none
**Continuation decision:** none

## Architecture decisions

- **Characters are code points.** `rotate` already splits a text with the string iterator (`areas/shuffle/rotate.mjs`). `mirror` does the same, so both functions of the area agree on what a character is and a character outside the Basic Multilingual Plane is not torn apart.
- **No grapheme segmentation.** Reversing by grapheme clusters would keep combined characters together, but mirroring twice would then not always give the text back: a text that starts with a combining mark forms a different cluster after the first mirroring. This would break the invariant that the concept requires.
- **One argument, no options.** The concept excludes options. Input that is not a string is not handled, as in `rotate`.

## Affected files

| File | Description |
|---|---|
| `areas/shuffle/mirror.mjs` | New: the function `mirror(text)` with a one-line comment, in the form of `rotate.mjs` |
| `areas/shuffle/mirror.test.mjs` | New: the tests of `mirror` |
| `areas/shuffle/index.mjs` | Add the export of `mirror` |
| `areas/shuffle/invariants.mjs` | Import `mirror` and add its entry |
| `areas/shuffle/README.md` | Add one line about `mirror(text)` |

## Implementation details

### Approach

1. Create `areas/shuffle/mirror.mjs` with the named export `mirror(text)`: split the text into code points with the string iterator, reverse them and join them.
2. Create `areas/shuffle/mirror.test.mjs` with `node:test` and `node:assert/strict`, in the form of `rotate.test.mjs`. Cover `abc`, the empty text and a text with an emoji between two letters.
3. Export `mirror` from `areas/shuffle/index.mjs`.
4. Add the entry `mirror` to `areas/shuffle/invariants.mjs`: mirroring the first random text twice gives exactly that text. Keep the existing entry `rotate` unchanged.
5. Add one line to the function list in `areas/shuffle/README.md` that names `mirror(text)` in backticks and says that it returns the characters in reverse order. The layout check looks for the backtick form with the opening parenthesis.

### Edge cases

- Empty text: the result is an empty string, without a special case.
- Text with one character: the result is the same text.
- Line breaks: a single line feed is an ordinary character. A Windows line break is two characters and comes out in reverse order; none is lost.
- Emoji of one code point: it stays whole.
- Combining marks and emoji made of several code points: their code points are reversed one by one. None is lost, but the display can change.
- Malformed text with unpaired surrogates in reversed order is not supported: two of them can join to one character. The sampling check does not produce such texts.

## Acceptance criteria

- [ ] `mirror('abc')` returns `cba`, and `mirror('')` returns an empty string.
- [ ] `mirror('a😀b')` returns `b😀a`.
- [ ] A test in `areas/shuffle/mirror.test.mjs` covers each of these three cases.
- [ ] `areas/shuffle/invariants.mjs` has an entry `mirror` that checks that mirroring a text twice gives the text back.
- [ ] `areas/shuffle/index.mjs` exports `mirror`, and `areas/shuffle/README.md` has one line about `mirror(text)`.
- [ ] `npm run check:shuffle` passes, including its sampling check with the unchanged `sampling.json`.

## Validation plan

- While working: `node --test areas/shuffle/mirror.test.mjs`.
- Complete validation: `npm run check:shuffle`, started directly as `AGENTS.md` prescribes. It runs the layout check, all tests of the area and the sampling check, about 40 minutes in total, with a line every 30 seconds. Where commands run through a runner, use the environment and the admission limit that `AGENTS.md` names.
- The gates of other areas are not needed, because no file outside `areas/shuffle/` changes apart from this plan.

## Assumptions and open points

- Verified: the form of a function, its test, the export, the invariant and the `README.md` line, from the existing files of `areas/shuffle/` and from `tools/check.mjs`.
- Verified: the sampling check calls every invariant with two random texts and a count; `mirror` needs only the first text.
- Assumption: work package 4 adds its own lines to `index.mjs`, `invariants.mjs` and `README.md` of the same area. In `index.mjs`, `README.md` and the entries of `invariants.mjs` both additions are kept on integration. The shared import line of `invariants.mjs` is merged into one import that names all functions, because two imports of `rotate` are a syntax error that only the sampling check finds. After such a merge `npm run check:shuffle` runs again.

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
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 0 |

### Findings

- Scope, Note: the concept's non-goal of a repeatable result and the "Done when" of work package 4 contradict each other. Not incorporated: this concerns only `scramble(text)`; `mirror(text)` always gives the same result for the same text.

### Review history (2026-12-31, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 1 |

#### Findings

- Maintainability, Note: keeping both sides of a conflict with work package 4 would import `rotate` twice in `invariants.mjs`. Adjusted: the assumption now says that the shared import line is merged and the gate runs again.

## Open points

- No open points.

## Build completion

- **Requirement:** `mirror(text)` in `areas/shuffle/` returns the characters of a text in reverse order. All acceptance criteria are met.
- **Architecture decisions:** as planned. A character is a code point, there is no grapheme segmentation, and the function takes one argument.
- **Affected files:** `areas/shuffle/mirror.mjs` and `areas/shuffle/mirror.test.mjs` are new; `areas/shuffle/index.mjs`, `areas/shuffle/invariants.mjs` and `areas/shuffle/README.md` have the additions of the plan. No other project file changed.
- **Implementation details:** the text is split with the string iterator, reversed and joined. The invariant `mirror` checks that mirroring twice gives the text back; the entry `rotate` is unchanged.
- **Documentation:** the `README.md` of the area has one line about `mirror(text)`. The root `README.md`, `AGENTS.md` and `docs/system/` need no change: no term, boundary, command or requirement changed.
- **Test results:** `npm run check:shuffle` passed with exit code 0 on the final code, including the sampling check of 2,400 seconds with the unchanged `sampling.json`.

<!-- effective-flow-decision-record:begin v1 -->

### Scored decisions

No scored decision is recorded for this package.

<!-- effective-flow-decision-record:end -->

## Review findings

**Date:** 2026-12-31
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
