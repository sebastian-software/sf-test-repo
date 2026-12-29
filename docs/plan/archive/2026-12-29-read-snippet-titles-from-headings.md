# Read snippet titles from headings

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-snippets-c-codex#2
**Base branch:** origin/effective-flow/concept/2026-12-28-snippets-c-codex

## Approval view

- Add `snippetTitle(root, name)` so the page can read a snippet title using its existing directory and name.
- Return the first nonempty hash-style heading found by scanning source lines, including a matching line inside a code fence. If no line qualifies, return `null` so the page can display the snippet name.
- Reuse `readSnippet` and let its read errors reach the caller. Keep the existing snippets functions as they are.
- Callers remain responsible for choosing an allowed snippet name and rendering the returned title as text.
- Limit the feature to the snippets module, its public export, tests, and one README entry. Use a line scan with no Markdown parser, options, or page changes. Verify it with `npm run check:snippets`.

## Requirement

Work package 2 of `docs/concept/2026-12-28-snippets-c-codex.md` adds an asynchronous public API that obtains the text through `readSnippet(root, name)`. A snippet whose first line is `# Hello` yields `Hello`. A readable snippet with no qualifying heading yields `null`.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, Snippet details concept, work package 2.
- **Original outcome:** Read the first snippet heading through `readSnippet`, return `null` when it is absent, and pass the snippets gate.
- **Last evaluated attempt:** None. Planning inspected base commit `a2b6025` and confirmed the existing read helper is available.
- **No-progress count:** 0.
- **Cumulative approach:** The public read helper and test conventions are identified. The new function, tests, and area gate remain to be verified during implementation.
- **Continuation decision:** None.

## Architecture decisions

- Keep title extraction in its own ES module and import `readSnippet` directly from `read-snippet.mjs`. This reuses the established filename and UTF-8 read behavior and avoids a circular import through `index.mjs`.
- Inspect lines in order and return once a title is found. Recognize an ATX heading line with up to three leading spaces, one to six opening `#` characters, then a space or tab and title text. Strip an optional closing run of `#` characters preceded by a space or tab and followed only by optional spaces or tabs, then trim the title. Preserve inline text as written.
- A failed file read rejects with the existing error. `null` represents the absence of a title in text that was successfully read.
- The caller supplies an allowed snippet name and renders the title as text. The helper uses the same path handling as `readSnippet`.

## Affected files

| File | Description |
| --- | --- |
| `areas/snippets/snippet-title.mjs` | Add the named async `snippetTitle(root, name)` function. |
| `areas/snippets/snippet-title.test.mjs` | Exercise the public export with temporary snippet files and Node's test runner. |
| `areas/snippets/index.mjs` | Re-export `snippetTitle`. |
| `areas/snippets/README.md` | Add one entry describing the first heading result, `null` fallback, allowed-name precondition, and text rendering. |

## Implementation details

1. Await `readSnippet(root, name)` once, scanning the resulting text by line and supporting LF and CRLF files.
2. Extract the title from the first qualifying heading with nonempty text. Skip blank headings and lines such as `#hashtag`, which have no separator after the opening marks. Return `null` when the scan finds no title.
3. Add the public export and README entry. Test through `index.mjs` using temporary files and the existing cleanup pattern.

## Acceptance criteria

- [ ] `await snippetTitle(root, name)` returns `Hello` for a file that starts with `# Hello`.
- [ ] The public export returns `First` for a CRLF file with body text, `#hashtag`, `# ###`, `## First ##`, then `# Second`.
- [ ] A file whose first matching source line is `## Learn C#` inside a code fence yields `Learn C#`, even if an unfenced heading follows it.
- [ ] Empty files and files with no qualifying heading return `null`.
- [ ] The implementation reads through `readSnippet` and rejects with `ENOENT` for a missing file.
- [ ] The four listed area files contain the entire feature change, and `npm run check:snippets` passes.

## Validation plan

- After the runner preflight, use `t3-project exec --environment sf-test-repo-160b54 --worktree <assigned-worktree> --max-wait 120 --timeout 120 -- node --test areas/snippets/snippet-title.test.mjs` for focused feedback.
- Start `t3-project exec --environment sf-test-repo-160b54 --worktree <assigned-worktree> --max-wait 120 --timeout 120 -- npm run check:snippets` as a background job and wait for its result. The gate checks the layout and runs the existing and new snippets tests.
- For both commands, allow the calling tool enough time for admission, any admission overrun, execution, and cleanup per the project runtime instructions. The runner's `--timeout` applies per phase.
- Inspect the diff to confirm the scoped files and the direct call to `readSnippet`.

## Assumptions and open points

- The helper recognizes hash-style heading lines directly in the source. It does not interpret Setext headings, code fences, or inline Markdown.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Security and privacy | 0 | 1 | 0 |
| Testability | 0 | 1 | 0 |
| Validation | 0 | 0 | 1 |

### Findings

- Important, resolved. The new README entry will describe caller responsibilities for selecting allowed names and rendering titles as text.
- Important, resolved. Added a fixture covering a matching source line inside a fence and preserving a literal hash in the title.
- Note, incorporated. Specified how to budget the calling tool's timeout for both checks.

### Review history (2026-12-29, plan)

Result at that time: Approved

#### Summary

The internal review checked the scope, read behavior, error handling, test cases, and runner invocation.

#### Findings

- Important, resolved. Documented the caller's responsibilities for selecting allowed names and rendering titles as text.
- Important, resolved. Clarified when to remove closing hashes and added a marker-only line to the CRLF case.
- Notes, incorporated. Named the gate and code-fence behavior in the approval view and specified how to run the gate through the project runner.

## Open points

- No open points.

## Build completion

The snippets area exports `snippetTitle(root, name)`. It reads through `readSnippet` and scans LF and CRLF source lines for the first nonempty hash-style heading. The helper strips optional closing marks, preserves inline text, returns `null` when no heading qualifies, and propagates read errors. The area README documents the result and the caller’s responsibilities for selecting allowed names and rendering titles as text.

The focused check passed all six title tests. `npm run check:snippets` passed the area layout check and all 12 tests in `sf-test-repo-160b54`.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

| Status | Count |
|---|---:|
| Fixed | 0 |
| Open / Not implemented | 0 |

No findings found.
