# Add snippetLength to the snippets area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-29-snippets-c2-codex#3
**Base branch:** origin/effective-flow/concept/2026-12-29-snippets-c2-codex

## Approval view

Add `snippetLength(text)` so the page can display the word count of a snippet. The function takes the text directly and counts whitespace-delimited tokens. Empty and whitespace-only strings return zero.

## Requirement

Expose a synchronous function in the snippets area that takes one string and returns its word count. In particular, `snippetLength('one two\nthree')` returns `3` and `snippetLength('')` returns `0`.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, concept `2026-12-29-snippets-c2-codex#3`.
- **Original outcome:** The page can obtain the word count of a snippet and the snippets gate passes.
- **Last evaluated attempt:** None.
- **No-progress count:** 0.
- **Cumulative approach:** Count whitespace-delimited tokens in the supplied text within the snippets area.
- **Continuation decision:** None.

## Architecture decisions

Use runs of non-whitespace characters as words, with JavaScript's whitespace semantics. This covers spaces, tabs and line breaks and counts attached punctuation as part of its token. Treat the input as plain text with no Markdown parsing. The function needs no file access, dependencies or options.

## Affected files

| File | Change |
| --- | --- |
| `areas/snippets/snippet-length.mjs` | Add the named synchronous function. |
| `areas/snippets/snippet-length.test.mjs` | Test word counts through the public index. |
| `areas/snippets/index.mjs` | Export `snippetLength`. |
| `areas/snippets/README.md` | Add one line describing the word count. |

## Implementation details

1. Count all nonempty runs of non-whitespace characters in the input string. Return zero when there are no runs.
2. Use the existing `node:test` and strict assertion conventions. Cover the concept example, an empty string, whitespace-only text and a mix of leading, trailing and repeated separators, including tabs and CRLF. Verify that `'# Heading\none\u00A0two'` counts as four tokens, covering a Markdown marker and a nonbreaking space.
3. Add the named export to the snippets index and add one README entry that explicitly says the function takes the snippet text directly.

## Acceptance criteria

- The snippets index exports `snippetLength(text)`. It returns `3` for `'one two\nthree'` and `0` for the empty string.
- Whitespace-only text returns `0`. Repeated or surrounding whitespace contributes no words.
- The change is confined to the function, test, export and README entry in the snippets area.
- The prescribed `npm run check:snippets` gate passes.

## Validation plan

Run `npm run check:snippets` as direct argv through `t3-project` in the assigned implementation worktree. Use environment `sf-test-repo-160b54` and a 120-second admission limit. The gate validates layout and runs the area tests.

## Plan review

**Result:** Approved

Independent review confirmed the scope, public API and validation gate. The revised plan clarifies the README entry and adds a case covering Markdown markers and nonbreaking spaces.

## Open points

- No open points.

## Build completion

Added and documented `snippetLength(text)` and tested it through the public snippets index. The independent implementation review found no issues. The prescribed `npm run check:snippets` gate passed in `sf-test-repo-160b54` with layout validation and all nine tests passing.
