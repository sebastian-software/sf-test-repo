# Add snippet title slugs

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-snippets-c-codex#1
**Base branch:** origin/effective-flow/concept/2026-12-28-snippets-c-codex

## Approval view

- Give editors a readable address segment for a new snippet using its title.
- Add a standalone `snippetSlug(title)` export with tests and an entry in the snippets README.
- Normalize equivalent Unicode spellings before forming lowercase runs of letters and Unicode decimal digits. Join the runs with hyphens. Titles with no letters or digits yield an empty result.
- Combining marks that remain separate after normalization can split a word into more than one run.
- Address collision handling and caller fallback are outside this package. The existing snippet path and reading APIs retain their behavior.

## Requirement

Work package 1 of the [Snippet details concept](../../concept/2026-12-28-snippets-c-codex.md) adds a pure string helper for new snippet addresses. This is a feature because it adds a public API to the snippets area. It takes one title string and needs no directory, filename, options, or dependencies.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, Snippet details concept, work package 1.
- **Original outcome:** Convert `Hello, big World!` to `hello-big-world`, return an empty string for titles without letters or digits, and pass the snippets gate.
- **Last evaluated attempt:** None. Planning inspected base commit `f2e5538`.
- **No-progress count:** 0.
- **Cumulative approach:** Planning the standalone helper, its export, documentation, and tests. The implementation and snippets gate remain to be verified.
- **Continuation decision:** None.

## Architecture decisions

- Keep slug creation in its own ES module within `areas/snippets/`. The helper works on title text directly and has no filesystem side effects.
- Use JavaScript's locale-independent lowercase conversion, NFC normalization, and Unicode letter and decimal digit categories. This keeps equivalent accent spellings consistent and preserves letters and digits from different writing systems.

## Affected files

| File | Description |
| --- | --- |
| `areas/snippets/snippet-slug.mjs` | Add the named `snippetSlug(title)` function. |
| `areas/snippets/snippet-slug.test.mjs` | Test the public export with the built-in Node.js test runner. |
| `areas/snippets/index.mjs` | Add a named export for the helper. |
| `areas/snippets/README.md` | Add one line documenting the helper and its empty result. |

## Implementation details

### Approach

1. Lowercase the title, normalize it to NFC, identify runs of letters and decimal digits, and join the runs with a single hyphen.
2. Add the named export alongside the existing snippet functions and one entry in the area README that describes the title-only helper for editors.
3. Test the export with the acceptance examples, including both spellings of the accented title.

### Edge cases

- Leading and trailing punctuation, spaces, and hyphens produce no leading or trailing separator.
- Multiple adjacent separators produce one hyphen. With no letter or digit runs the result is empty.
- Characters outside the letter and decimal digit categories after normalization, including combining marks that remain separate, act as separators.
- Two different titles may yield the same slug. This helper performs no uniqueness check.

## Acceptance criteria

- [ ] The public export returns `hello-big-world` for `Hello, big World!`.
- [ ] Empty input and titles with no letters or digits return the empty string.
- [ ] Repeated separators collapse and edge separators disappear while letters and digits are preserved in lowercase. Both `--CAFÉ  /  42--` and `--CAFE\u0301  /  42--` yield `café-42`.
- [ ] `हिन्दी ٤٢` yields `ह-न-द-٤٢`, covering both remaining combining marks and non-ASCII decimal digits.
- [ ] The package adds only the function, its test, its export, and the area README entry.
- [ ] `npm run check:snippets` passes.

## Validation plan

- During implementation, use `node --test areas/snippets/snippet-slug.test.mjs` through the assigned runner for focused checks.
- After checking the assigned worktree and environment, start `t3-project exec --environment sf-test-repo-160b54 --worktree <assigned-worktree> --max-wait 120 -- npm run check:snippets` in the background and wait for its result. This checks area layout and runs the new test alongside the existing snippets tests.
- Check the diff against the four paths listed above.

## Assumptions and open points

- The contract covers strings. Title, length, and page changes belong to other work.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
| --- | ---: | ---: | ---: |
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 1 | 0 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 0 |

### Findings

- Important, resolved: the approval view now identifies Unicode decimal digits and the effect of combining marks on word boundaries.
- Note, incorporated: test both behaviors together and specify how to run the full area gate.
- Note: the new README line explicitly identifies the title-only editor helper. The package calls for one new line, so the existing introduction stays outside the edit.

### Review history (2026-12-29, plan)

Result at that time: Approved

#### Summary

- Checked scope, architecture, safety, error cases, testability, and validation. No blocking findings.

#### Findings

- Important, resolved: specify normalization and remaining combining marks and test equivalent accent spellings.
- Notes, incorporated: identify the inspected base, make the gate invocation explicit, and document the title-only helper for editors.

## Open points

- No open points.

## Build completion

The snippets area exports `snippetSlug(title)` for deriving an address from a title. The helper lowercases the title, normalizes it to NFC and joins runs of Unicode letters and decimal digits with hyphens. The area README documents the empty-string result. The public-export tests cover punctuation, equivalent accented spellings, combining marks, decimal digits and superscript numbers.

`npm run check:snippets` passed the area layout check and all five tests before review. Review identified one test gap for non-decimal numbers. The subsequent focused run of `node --test areas/snippets/snippet-slug.test.mjs` passed all five slug tests, including the added superscript case. Both commands ran in `sf-test-repo-160b54`.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

### Summary

| Status | Count |
|---|---:|
| Fixed | 1 |
| Open / Not implemented | 0 |

The follow-up review confirmed that the added test distinguishes Unicode decimal digits from other Unicode numbers.
