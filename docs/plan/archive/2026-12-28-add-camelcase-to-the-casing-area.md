# Add camelCase to the casing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-28-casing-ab-claude#2
**Base branch:** origin/effective-flow/concept/2026-12-28-casing-ab-claude

## Approval view

- **Intent:** `camelCase(text)` in the `casing` area joins the words of a text in camel case, so that a heading becomes an identifier.
- **Decisions:** the words come from `splitWords`; the first word is lower case, every later word starts with an upper-case letter and continues in lower case, whatever the case of the input; a text without words returns an empty string.
- **Non-goals:** no locale argument, no options, no other function of the concept, no change to `splitWords` or `capitalize`.
- **Risks:** acronyms and inner capitals are lost (`HTML` becomes `html` as the first word and `Html` later, `fooBar` becomes `foobar` or `Foobar`). A text that starts with a digit gives a result that starts with a digit, which is not a valid identifier in most languages. `splitWords` separates words at combining marks and drops them, so the same heading in decomposed Unicode gives a different identifier, and headings in scripts such as Devanagari or Thai lose characters. A heading in capitals that writes `ß` as `SS` gives a different identifier too.
- **Change:** one new function file, its test file, one export and one `README.md` line, all in `areas/casing/`.
- **Check:** `npm run check:casing`.

## Requirement

Callers build identifiers from headings by hand, each slightly differently, so the same text ends up as different
identifiers. Work package 2 of the concept "Casing functions (ab-claude)" adds `camelCase(text)` to `areas/casing/`,
based on `splitWords` from package 1.

The recommended workflow is Feature because the library gains a new public function.

## Outcome checkpoint

**Primary source:** work package 2 of concept `2026-12-28-casing-ab-claude`, repository `github.com/sebastian-software/sf-test-repo`
**Original outcome:** `camelCase(text)` is exported by the `casing` area with a test, takes its words from `splitWords`, and the gate of the area passes; only `areas/casing/` changes.
**Last evaluated attempt:** none
**No-progress count:** 0
**Cumulative approach:** none, fresh baseline
**Continuation decision:** none

## Architecture decisions

- **`splitWords` owns the word rule.** `camelCase` imports it from `./split-words.mjs` and splits nothing itself.
- **`capitalize` owns the upper-case first letter.** `camelCase` imports it from `./capitalize.mjs` and applies it to the lower-cased word. Both imports stay inside the area, which `AGENTS.md` allows.
- **The input case does not matter.** Every word is lower-cased completely before it is joined, so that headings that differ only in case give the same identifier, apart from letters whose upper case does not map back, such as `ß`.
- **Fixed Unicode mapping.** Only `toLowerCase` and, through `capitalize`, `toUpperCase` are used, as the concept demands.
- **The file is named `camel-case.mjs`,** like the other functions with two words (`split-words.mjs`).

## Affected files

| File | Description |
|---|---|
| `areas/casing/camel-case.mjs` | New: exports `camelCase(text)` with a one-line comment that states the joining rule |
| `areas/casing/camel-case.test.mjs` | New: tests of the function with `node:test` |
| `areas/casing/index.mjs` | Add the export of `camelCase` |
| `areas/casing/README.md` | Add one line about `camelCase(text)` |

## Implementation details

### Approach

1. Create `areas/casing/camel-case.mjs` with the named export `camelCase(text)`. It takes the words from `splitWords`, lower-cases each one, applies `capitalize` to every word but the first, and joins them without a separator.
2. Create `areas/casing/camel-case.test.mjs` in the style of `split-words.test.mjs`, covering the acceptance criteria.
3. Export `camelCase` from `areas/casing/index.mjs`.
4. Add one list item to `areas/casing/README.md`, starting with `` `camelCase(text)` ``, which says that it joins the words of a text in camel case and lower-cases all other letters. The layout check looks for that spelling.

### Edge cases

- An empty text and a text of separators only, such as `' ,-'`, return an empty string without a special case, because `splitWords` returns `[]`.
- A single word is only lower-cased.
- A word that starts with a digit stays as it is apart from lower-casing: `'hello 2 worlds'` gives `hello2Worlds`.
- Letters outside ASCII follow the same rule: `'größe ÄNDERN'` gives `größeÄndern`.
- An apostrophe separates words, as `splitWords` defines it: `"well-known don't"` gives `wellKnownDonT`.

## Acceptance criteria

- [ ] `camelCase('Hello big world')` returns `helloBigWorld`.
- [ ] `camelCase('')` and `camelCase(' ,-')` return an empty string.
- [ ] `camelCase('HELLO big WORLD')` returns `helloBigWorld`, and `camelCase('fooBar baz')` returns `foobarBaz`.
- [ ] `camelCase('hello 2 worlds')` returns `hello2Worlds`, and `camelCase('größe ÄNDERN')` returns `größeÄndern`.
- [ ] `camelCase("well-known don't")` returns `wellKnownDonT`.
- [ ] `areas/casing/camel-case.mjs` takes its words from `splitWords` and contains no word rule of its own.
- [ ] The tests in `areas/casing/camel-case.test.mjs` cover every return value above.
- [ ] `npm run check:casing` passes, and only the four files under "Affected files" and this plan have changed.

## Validation plan

- While working: `node --test areas/casing/camel-case.test.mjs`.
- Complete gate: `npm run check:casing`, started directly as one command. It checks the layout (test file, export, `README.md` line) and runs all tests of the area; it takes a few seconds.
- Where commands run through a runner with prepared environments, use the environment `sf-test-repo-160b54` and wait at most 120 seconds for admission, as `AGENTS.md` says.

## Assumptions and open points

- Verified in the code: `splitWords` returns an array of words with their case kept, and `[]` for a text without words; `capitalize` changes only the first character and works on whole code points; `areas/casing/` has no `sampling.json`, so its gate runs no sampling check.
- Assumption: callers pass a string, as for the other functions of the library; other types get no handling of their own.
- Known limit: a leading digit is kept. The concept names no rule for it, and dropping or prefixing it would add behavior the concept does not ask for.
- Known limit: a combining mark separates words and is dropped, as `splitWords` defines it, so `'die Größe'` in decomposed form gives `dieGroSSe`. Composed Latin text such as `'Größe'` is not affected; scripts that write vowels as marks, such as Devanagari or Thai, are affected in composed form too. The word rule stays with `splitWords`.
- Known limit: the fixed Unicode mapping turns a few first letters into two capitals, for example `'a ßen'` into `aSSen`, and `SS` does not map back to `ß`: `'die Größe'` gives `dieGröße`, `'DIE GRÖSSE'` gives `dieGrösse`. The concept demands this mapping, so there is no special handling.

### Decided by score

<!-- effective-flow-scored-decisions:begin v1 -->
```json
[
  {
    "site": "S-CLR",
    "question": "What does camelCase do with the letters after the first letter of each word?",
    "options": [
      "Lower-case the rest of every word",
      "Keep the rest of every word",
      "Lower-case the first word, keep the rest of later words"
    ],
    "scores": [
      {
        "label": "Lower-case the rest of every word",
        "score": 8,
        "reason": "Headings that differ only in case give the same identifier, which is the concept's goal, and it needs only toLowerCase plus capitalize; the cost is that acronyms and inner capitals such as fooBar are flattened."
      },
      {
        "label": "Keep the rest of every word",
        "score": 3,
        "reason": "It preserves fooBar and HTML, but an upper-case first word gives hELLO, which is not camel case, and it needs new logic to lower-case only the first letter."
      },
      {
        "label": "Lower-case the first word, keep the rest of later words",
        "score": 6,
        "reason": "It is the smallest change, reusing capitalize as it is and always starting validly, but later words keep input case, so WORLD and World still give different identifiers."
      }
    ]
  }
]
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
| Error cases | 0 | 0 | 1 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

### Findings

- Error cases, Note: the plan said that composed text is not affected by the combining-mark limit, which does not hold for scripts that write vowels as marks. Adjustment: known limit and risks corrected.

### Review history (2026-12-28, effective-flow plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 1 |
| Testability | 0 | 0 | 0 |
| Scope | 0 | 0 | 0 |
| Maintainability | 0 | 0 | 0 |

#### Findings

- Error cases, Note: the plan promised the same identifier for headings that differ only in case, which does not hold for `ß` and `SS`. Adjustment: exception added to the architecture decision, the known limits and the risks.

## Open points

- No open points.

## Build completion

- **Requirement:** `camelCase(text)` is exported by the `casing` area and joins the words of a text in camel case, as planned.
- **Architecture decisions:** implemented as planned, without deviations. The words come from `splitWords`; every word is lower-cased, and `capitalize` is applied to all but the first.
- **Affected files:** `areas/casing/camel-case.mjs`, `areas/casing/camel-case.test.mjs`, `areas/casing/index.mjs`, `areas/casing/README.md`.
- **Implementation details:** one expression without state, dependencies, a word rule of its own or handling for values that are not strings.
- **Documentation:** the `README.md` of the area describes the function. The root `README.md` and `AGENTS.md` name no single functions and stay as they are.

## Test results

- `npm run check:casing`, run in the environment `sf-test-repo-160b54`: exit code 0, layout ok, 10 of 10 tests passed, 5 of them for `camelCase`. They cover every return value of the acceptance criteria.
- The files in `areas/casing/` did not change after that run, so the final check had no test to repeat.

## Review findings

**Date:** 2026-12-28
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
