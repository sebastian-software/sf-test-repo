# Interleave two texts in the shuffle area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-29-shuffle-e2-codex#1
**Base branch:** origin/effective-flow/concept/2026-12-29-shuffle-e2-codex

## Approval view

- **Outcome:** With `interleave(first, second)`, puzzle authors can alternate characters from two strings, starting with the first string, and get the remainder of the longer string in order.
- **Scope:** Add the function, its tests, its public export, one README entry, and one character-preservation invariant in `areas/shuffle/`.
- **Non-goals:** Random order and configurable behavior are outside this package.
- **Decision:** Use JavaScript string iteration, as `rotate` does, so a supplementary Unicode character within an input stays intact.
- **Verification:** The full shuffle gate includes 1,500 seconds of sampling.

## Requirement

Package 1 adds `interleave(first, second)` as a public shuffle function. For example, `interleave('ace', 'bd')` returns `'abcde'`. This is a feature because it gives library callers a new operation.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, concept `2026-12-29-shuffle-e2-codex#1`.
- **Original outcome:** Deterministic two-string interleaving with an ordered remainder, character preservation, and a passing shuffle gate.
- **Last evaluated attempt:** None. At the observed package base `422e65d` on 2026-12-29, the repository contains the shuffle export, layout checks, and sampling infrastructure.
- **No-progress count:** 0.
- **Cumulative approach:** Plan the feature within the existing shuffle area. Implementing the behavior, testing the public export and invariant, and passing the combined gate are the remaining proof.
- **Continuation decision:** None at initial planning.

## Architecture decisions

- Use the shuffle area's plain ES-module layout and Node.js built-in test runner.
- Keep the function pure and deterministic. Iterate each input separately by code point and preserve input order within each stream.
- Use the existing sampler and sorted-character helper to check that the output preserves every character occurrence across its two well-formed input texts.

## Affected files

| File | Planned change |
|---|---|
| `areas/shuffle/interleave.mjs` | Add the named function. |
| `areas/shuffle/interleave.test.mjs` | Verify exact outputs through the area's public export. |
| `areas/shuffle/index.mjs` | Export `interleave`. |
| `areas/shuffle/README.md` | Describe the signature, starting order, and remainder in one entry. |
| `areas/shuffle/invariants.mjs` | Add one invariant that compares sorted output with sorted combined inputs. |

## Implementation details

1. Walk the two strings in input order. For each position present in both inputs, append the first input's character and then the second input's character. Append any remaining characters from the longer input in their original order.
2. Export the function from the area index and add the README entry.
3. Use `interleave('ace', 'bd')` returning `'abcde'` as the longer-first case through the public export. Also test equal lengths, a longer second input, each input empty, both inputs empty, and duplicate characters and whitespace. Check `interleave('😀a', 'bc')` gives `'😀bac'` and `interleave('a\u0301', 'bc')` gives `'ab\u0301c'` to verify that alternation preserves supplementary characters and treats combining marks as separate code points. Include a repeated call on identical inputs.
4. Import the function from the existing index import in `invariants.mjs`. Compare the output's sorted characters with the sorted concatenation of the sampler's two well-formed texts. The invariant consumes the sampler's two text arguments.

## Acceptance criteria

- [ ] The feature passes the combined shuffle gate with its preservation invariant active.
  - `npm run check:shuffle` exits 0 with the new function exported and documented and the tests covering alternation, remainder order, and code-point behavior.
  - `areas/shuffle/invariants.mjs` registers exactly one `interleave` entry alongside `rotate` and compares input and output character multiplicity.

## Validation plan

- During implementation, run `node --test areas/shuffle/interleave.test.mjs` through the project runner for quick feedback.
- Run the prescribed `npm run check:shuffle` as direct command arguments through `t3-project` in the implementation worktree, using environment `sf-test-repo-160b54` and `--max-wait 120`. Start the gate in the background and wait for exit 0. Allow the full 1,500-second sampling run plus admission, startup, and cleanup. The sampling check reports progress every 30 seconds.

## Assumptions and open points

- The API accepts JavaScript strings and appends the pieces yielded by each input's string iterator as supplied.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 0 |
| Testability | 0 | 0 | 2 |
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 0 |

### Findings

- **Note · Testability.** Added a combining-mark case to verify that interleaving follows code-point order.
- **Note · Testability.** Made invariant registration explicit because the sampling runner only executes entries it finds.
- **Note · Scope.** Named the public function and its signature in the approval view.

### Review history (2026-12-29, plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 1 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

#### Findings

- **Note · Error cases.** Clarified what the function appends for JavaScript strings and specified the well-formed inputs covered by the sampling invariant.
- **Note · Testability.** Specified the concept's exact longer-first example as a test through the public export.

## Open points

- No open points.

## Build completion

- Added and documented `interleave(first, second)` in the shuffle area. It alternates Unicode code points and keeps the longer input's remainder in order.
- Added tests through the public export and a sampling invariant that preserves character multiplicity. The independent review confirmed that the comparison preserves code-point boundaries and that tests cover supplementary characters in both inputs.
- `npm run check:shuffle` exited 0 in the project runner after the review correction. It passed the layout check, all six shuffle tests, and 1,500 seconds of sampling.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

| Status | Count |
| --- | ---: |
| Fixed | 1 |
| Open / Not implemented | 0 |
