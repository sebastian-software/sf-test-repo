# Count words in snippet text

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-snippets-c-codex#3
**Base branch:** origin/effective-flow/concept/2026-12-28-snippets-c-codex

## Approval view

- Add `snippetLength(text)` to the public snippets API so the page can display a word count for text it already has.
- Count runs separated by JavaScript whitespace in the raw source text, including standalone Markdown markers or punctuation. Empty and whitespace-only strings return zero.
- Add one module, its test, a public export and one README entry in the snippets area. Verify with `npm run check:snippets`.

## Requirement

Work package 3 of the [Snippet details concept](../concept/2026-12-28-snippets-c-codex.md#roadmap-and-work-packages) adds a synchronous word count for a snippet's source text. The function receives a string directly.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, Snippet details concept, work package 3.
- **Original outcome:** Return three for `'one two\nthree'` and zero for empty text, and pass the snippets gate.
- **Last evaluated attempt:** None. Base commit `4e17a09` already exports the slug and title APIs and lacks the length function.
- **No-progress count:** 0.
- **Cumulative approach:** The snippets layout and validation entry point are known. Implementation and test results are pending.
- **Continuation decision:** None.

## Architecture decisions

Use a dependency-free ES module in the snippets area. A word is a maximal run of characters separated by JavaScript whitespace. Count the raw source text, with punctuation and Markdown markers treated like other non-whitespace characters. The API takes one string and returns an integer.

## Affected files

| File | Description |
| --- | --- |
| `areas/snippets/snippet-length.mjs` | Add the named `snippetLength(text)` function. |
| `areas/snippets/snippet-length.test.mjs` | Cover the public API through the area index using Node's test runner. |
| `areas/snippets/index.mjs` | Re-export `snippetLength`. |
| `areas/snippets/README.md` | Add one entry describing the whitespace-delimited count of already-read source text. |

## Implementation details

1. Count contiguous runs of non-whitespace in the input, with zero when there is no match.
2. Add the public export, tests and README entry. Keep the change within the four listed files.

## Acceptance criteria

- [ ] `snippetLength('one two\nthree')` returns `3`.
- [ ] Empty and whitespace-only strings return `0`.
- [ ] `snippetLength('  one,\t  two\r\nthree!  ')` returns `3`.
- [ ] `snippetLength('#\u00A0hello —')` returns `3`, counting standalone marks and treating a nonbreaking space as a separator.
- [ ] `npm run check:snippets` passes with the new module included.

## Validation plan

- Run the worktree preflight, then run `t3-project exec --environment sf-test-repo-160b54 --worktree <assigned-worktree> --max-wait 120 --timeout 120 -- node --test areas/snippets/snippet-length.test.mjs` for focused feedback.
- Run the prescribed area gate in the background with `t3-project exec --environment sf-test-repo-160b54 --worktree <assigned-worktree> --max-wait 120 --timeout 120 -- npm run check:snippets` and wait for its result. Allow the caller timeout to cover admission, admission overrun, execution and cleanup as described in the runtime instructions.
- Inspect the diff against the four listed files.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| API description | 0 | 0 | 2 |

### Findings

- Note, incorporated. The approval view states how JavaScript whitespace and raw Markdown affect the count.
- Note, covered by the plan. The README entry will describe the raw source input and its whitespace-delimited count.

### Review history (2026-12-29, plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Testability | 0 | 1 | 0 |
| Maintainability and traceability | 0 | 0 | 2 |

#### Findings

- Important, resolved. Added a public test case that distinguishes raw source counting from punctuation removal and JavaScript whitespace from ASCII-only splitting.
- Note, incorporated. The README entry will describe the already-read text input.
- Note, incorporated. The requirement links to package 3 and the checkpoint records the inspected base.

## Open points

- No open points.

## Build completion

The snippets area exports `snippetLength(text)` and documents its raw-text input. It counts runs separated by JavaScript whitespace, including standalone Markdown and punctuation marks. Empty and whitespace-only strings return zero.

The focused check passed all four new tests. `npm run check:snippets` passed the area layout check and all 16 tests in `sf-test-repo-160b54`.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

| Status | Count |
|---|---:|
| Fixed | 0 |
| Open / Not implemented | 0 |

No findings found.

