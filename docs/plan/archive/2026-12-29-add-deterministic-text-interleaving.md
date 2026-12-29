# Add deterministic text interleaving

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-shuffle-counting-e-codex#1
**Base branch:** origin/effective-flow/concept/2026-12-28-shuffle-counting-e-codex

## Approval view

- Add `interleave(first, second)` to the `shuffle` area so puzzle authors can alternate two texts without losing characters.
- Start with the first text and append the remainder when one input ends. Use native string iteration, as `rotate` does. Well-formed text retains its character counts. If isolated surrogate units become adjacent, both units remain and JavaScript may read them as one code point.
- Keep the API deterministic and option-free. Word counting belongs to its own package.
- The required shuffle gate runs for about 25 minutes because of sampling.

## Requirement

Implement package 1 of the [interleaving and word count concept](../concept/2026-12-28-shuffle-counting-e-codex.md). The new function is a Feature because it adds a public operation to the area. For example, `interleave('ace', 'bd')` returns `'abcde'`.

## Outcome checkpoint

- **Primary source:** `github.com/sebastian-software/sf-test-repo`, concept package `2026-12-28-shuffle-counting-e-codex#1`, planning baseline `f2e553813bb19dac4d8caef3260adc77c5c4dc09`.
- **Original outcome:** Puzzle authors can interleave two texts without losing characters. The acceptance criteria below define the required evidence.
- **Last evaluated attempt:** None.
- **No-progress count:** 0.
- **Cumulative approach:** Plan the area function, tests, public export, README entry and invariant. Implementation and the shuffle gate are pending.
- **Continuation decision:** None.

## Architecture decisions

- Keep the implementation and tests within `areas/shuffle/`. The area already exposes its functions through `index.mjs` and uses plain ES modules without dependencies.
- Use native string iteration, following the existing `[...text]` convention in `rotate.mjs`. Preserve each input's iterator sequence, including whitespace and repeated characters, and copy every element's UTF-16 units verbatim.
- Add one invariant that compares character multisets for sampled inputs. Assert output order in unit tests.

## Affected files

| File | Description |
|---|---|
| `areas/shuffle/interleave.mjs` | Add the named `interleave` function. |
| `areas/shuffle/interleave.test.mjs` | Verify exact output through the public export. |
| `areas/shuffle/index.mjs` | Export `interleave`. |
| `areas/shuffle/README.md` | Add one line describing the function. |
| `areas/shuffle/invariants.mjs` | Register one character-preservation invariant. |

## Implementation details

1. Use the native string iterator on each input. Take the next element from the first input, then the second, and repeat while both have elements available. Append the remaining sequence from either input in order and join the elements as supplied.
2. Export the function from the area index and add its README entry. Write strict `node:test` assertions for the concept example, the second input supplying the remainder, either input empty, both inputs empty, and repeated characters and whitespace. Include a supplementary-plane character in the alternating prefix with a nonempty opposite input to catch UTF-16 code-unit indexing. Check that joining an isolated high surrogate from the first input with an isolated low surrogate from the second preserves both units in that order.
3. Use the sampling invariant's two input strings. Compare the sorted output characters with the sorted combined input characters so that a dropped or duplicated character fails, even when the expected output has repeats. This invariant covers the sampling alphabet. The unit tests cover supplementary-plane characters.

## Acceptance criteria

- [ ] `npm run check:shuffle` passes on the exported and documented function, with exact-output tests for the concept example, both remainder directions, empty inputs and character handling, and one sampling invariant that verifies preservation with multiplicity.

## Validation plan

- Run `node --test areas/shuffle/interleave.test.mjs` through `t3-project` for focused feedback.
- Run the complete `npm run check:shuffle` gate as direct command arguments through `t3-project` in environment `sf-test-repo-160b54`, with at most 120 seconds of admission wait. Run it in the background. Set the runner's command-phase timeout to cover the 1,500-second sample plus the rest of the gate and set the background tool's wall timeout to also cover admission, runner setup and cleanup. Wait for the gate's exit result.

## Assumptions and open points

- The input contract is two strings. The concept leaves character granularity implicit, so the plan follows the area's native string-iterator convention. A JavaScript string can contain isolated surrogate units. Joining elements can bring two such units together to form a surrogate pair, so character-multiset preservation is a guarantee for well-formed Unicode inputs.

## Plan review

**Result:** Approved

### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 1 | 0 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 0 |

### Findings

- Important (Error cases). Joining isolated UTF-16 surrogates can change how the result is parsed into code points. Clarified the preservation guarantee in the approval view and implementation details, and added an exact-output test for this case.
- Note (Testability). Distinguished the gate command timeout from the background tool deadline.
- Note (Scope). Recorded the fresh baseline in the standard outcome checkpoint fields.

### Review history (2026-12-29, plan)

Result at that time: Approved

#### Summary

The initial review raised three notes. They were incorporated.

#### Findings

- Note (Testability). Put the supplementary-plane character in the alternating prefix so the test detects code-unit indexing.
- Note (Testability). Allow the full sampling runtime and require the complete gate's exit result.
- Note (Scope). Record the baseline and link the source work package.

## Open points

- No open points.

## Build completion

- Implemented deterministic alternation in `interleave(first, second)`, starting with the first
  input and preserving the order of the remainder.
- Used native string iteration. Added the public shuffle export, documented the function in the
  area README and checked character counts with multiplicity in the sampling invariant.
- The focused tests passed all five cases, including empty inputs, whitespace and Unicode. The
  prescribed `npm run check:shuffle` gate passed the layout check, all six tests and 1,500 seconds
  of sampling.
- Final validation confirmed that review left the tested product files unchanged.

## Review findings

**Date:** 2026-12-29
**Reviewer:** Node.js reviewer

No findings found.
