# Add snippetTitle to the snippets area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-29-snippets-c2-codex#2
**Base branch:** origin/effective-flow/concept/2026-12-29-snippets-c2-codex

## Approval view

Add the async `snippetTitle(root, name)` export so the page can display the first heading of a snippet by name. Return `null` when the snippet has no heading so the page can display the name. The package uses the existing reader and covers the function, its tests, its export and one README line.

## Requirement

Read the snippet with `readSnippet(root, name)`. Return `Hello` for a file beginning with `# Hello` and `null` for a file with no heading. This adds a public export and uses the Feature workflow.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, concept `2026-12-29-snippets-c2-codex#2`.
- **Original outcome:** The page can read a snippet title by name and the snippets gate passes.
- **Last evaluated attempt:** None.
- **No-progress count:** 0.
- **Cumulative approach:** Reuse the snippets reader and scan the returned text by line.
- **Continuation decision:** None.

## Architecture decisions

- Keep the implementation and tests in `areas/snippets`. Use the existing async reader and let its read errors propagate, preserving the distinction between an unreadable file and a readable file without a heading.
- The concept leaves heading syntax unspecified beyond the example. Recognize lines beginning with one to six hash marks followed by a space or tab and nonempty title text. Use the first matching line and trim surrounding whitespace from its title. The scan treats each line independently of Markdown block context.

## Affected files

| File | Description |
| --- | --- |
| `areas/snippets/snippet-title.mjs` | Add the async named function. |
| `areas/snippets/snippet-title.test.mjs` | Exercise it through the public index with temporary files. |
| `areas/snippets/index.mjs` | Export `snippetTitle`. |
| `areas/snippets/README.md` | Add one line describing the title and null result. |

## Implementation details

1. Await `readSnippet(root, name)` from `read-snippet.mjs`. Inspect lines in order with LF and CRLF support. Return the trimmed title from the first line that matches the heading rule, or `null` at the end.
2. Follow the temporary-directory and cleanup pattern in `read-snippet.test.mjs`. Test a file starting with `# Hello`, a file with no heading, and a CRLF file with an invalid hash line before two headings to prove the first valid heading wins. Use a deeper heading, a tab separator and surrounding title whitespace in the first valid heading. Verify a missing file rejects with the reader's error.
3. Export the function from the index and document its result in the area README.

## Acceptance criteria

- The snippets index exports `snippetTitle(root, name)`. Calling it with the directory and filename of a snippet starting with `# Hello` resolves to `Hello`.
- A snippet with no matching heading resolves to `null`. With multiple matching headings, the first supplies the title. A missing file rejects.
- The implementation reads through `readSnippet`, introduces no dependencies or options and leaves the existing reader and path function intact.
- `npm run check:snippets` passes with the new and existing tests.

## Validation plan

Run the prescribed `npm run check:snippets` gate as direct argv through `t3-project` in the assigned implementation worktree. Use environment `sf-test-repo-160b54` and a 120-second admission limit. The gate checks file placement, export and README coverage, then runs the snippets tests.

## Plan review

**Result:** Approved

The review confirmed that the four snippets files, public API checks and combined gate cover package 2. No blocking findings.

## Open points

- No open points.

## Build completion

Added and documented `snippetTitle` and tested it through the snippets index. The independent implementation review found no issues. The prescribed `npm run check:snippets` gate passed in `sf-test-repo-160b54` with layout validation and all five tests passing.
