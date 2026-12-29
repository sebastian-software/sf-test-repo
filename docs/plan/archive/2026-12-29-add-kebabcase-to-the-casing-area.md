# Add kebabCase to the casing area

**Plan status:** Implemented
**Source:** effective-flow plan
**Recommended workflow:** Feature (`effective-flow build`)
**Concept package:** 2026-12-29-notes-c2-claude#1
**Base branch:** origin/effective-flow/concept/2026-12-29-notes-c2-claude

## Approval view

- **Intent:** a new function `kebabCase(text)` in `areas/casing/` turns a title into a readable address.
- **Behaviour:** lower case, words joined by one hyphen, no hyphen at either end; a text without letters or digits returns an empty string.
  An apostrophe separates words (`Don't` gives `don-t`); a capital inside a word does not (`helloWorld` gives `helloworld`).
- **Interface:** one new export of `areas/casing/index.mjs`; it takes only `text`. A test file and a line in the `README.md` of the area
  come with it.
- **Check:** `npm run check:casing` passes.
- **Decisions:** Unicode letters and digits are kept, so `Über uns` becomes `über-uns`. The Unicode form of the input is kept.
- **Non-goals:** no options, no change to `capitalize`, no new dependency, no work in another area.
- **Risks:** a browser may show an address with letters outside ASCII percent-encoded. Different titles can give the
  same address (`C++ basics` and `C# basics`), and titles that look the same can give different ones when their accents are
  stored differently. The length is not limited.

## Requirement

Work package 1 of the concept `2026-12-29-notes-c2-claude`: editors need a readable address for a new note, made from
its title. The casing area gets `kebabCase(text)` with its own file, its test, the export and the line in `README.md`.

The workflow is Feature because the library gets a new public function.

## Outcome checkpoint

**Primary source:** work package 1 of the concept `2026-12-29-notes-c2-claude`
**Original outcome:** `kebabCase('Hello, big World!')` returns `hello-big-world`, a text without letters or digits returns an empty string, and `npm run check:casing` passes
**Last evaluated attempt:** none
**No-progress count:** 0
**Cumulative approach:** none
**Continuation decision:** none

## Architecture decisions

- The function gets its own file, as `AGENTS.md` prescribes for every function. It imports nothing.
- A word starts with a Unicode letter or digit and continues with letters, digits and combining marks. Everything else
  separates words. Keeping the marks prevents a split inside a word whose accents are stored as separate characters.
- The function collects the words and joins them, instead of replacing separators. No hyphen can then stand at an end or
  twice in a row, and the empty result needs no special case.
- The text is not normalized to one Unicode form. That is the smaller change, and the concept does not ask for equal
  addresses of titles whose accents are stored differently.

## Affected files

| File | Description |
|---|---|
| `areas/casing/kebab-case.mjs` | New: the function `kebabCase(text)` with a one-line comment, like `capitalize.mjs` |
| `areas/casing/kebab-case.test.mjs` | New: its tests |
| `areas/casing/index.mjs` | Export `kebabCase` |
| `areas/casing/README.md` | One line about `kebabCase(text)` in the list of functions |

## Implementation details

### Approach

1. Write `areas/casing/kebab-case.test.mjs` in the style of `capitalize.test.mjs` (`node:test`, strict assertions) with
   the cases under "Edge cases" and the example of the requirement.
2. Write `areas/casing/kebab-case.mjs`: lower-case the text with `toLowerCase`, collect its words with a regular
   expression on Unicode properties (`\p{L}` letters, `\p{Nd}` digits, `\p{M}` marks, flags `g` and `u`), and join them with `-`. A text without
   a word gives an empty string.
3. Add the export to `areas/casing/index.mjs` and the line to `areas/casing/README.md`. The gate requires the
   text `` `kebabCase( `` there.

### Edge cases

- Empty text and a text of only punctuation or spaces: empty string.
- Separators at the start or end, or several in a row, such as ` -a_b- `: `a-b`.
- Digits stay: `Part 2` gives `part-2`. Other number characters, such as `½`, separate words.
- Letters outside ASCII stay: `Über uns` gives `über-uns`, also when the accent is stored as a separate character; the
  result then keeps that form. The test writes the separate accent as the escape `\u0308` in the input and in the expected
  value, because both forms look the same in the source.
- An apostrophe separates words: `Don't panic` gives `don-t-panic`.
- A capital inside a word does not split it: `helloWorld` gives `helloworld`.

## Acceptance criteria

- [ ] `kebabCase('Hello, big World!')`, imported from `areas/casing/index.mjs`, returns `hello-big-world`.
- [ ] `kebabCase('')` and `kebabCase('!!! ---')` return an empty string.
- [ ] Tests in `areas/casing/kebab-case.test.mjs` cover the example and every case under "Edge cases".
- [ ] `npm run check:casing` passes.
- [ ] The change touches only the four files under "Affected files", apart from this plan.

## Validation plan

- While working: `node --test areas/casing/kebab-case.test.mjs`.
- Complete validation: the gate `npm run check:casing`, started directly. It takes a few seconds and checks the layout
  and all tests of the area. Through the runner it uses the environment `sf-test-repo-160b54` and waits at most 120
  seconds for admission.

## Assumptions and open points

- Verified in the code: the area holds only `capitalize`, has no `sampling.json`, and `tools/check.mjs` checks for the test
  file, the export and the `README.md` text.
- Assumption: apostrophes and capitals inside a word get no special rule, because the concept names none.
- Assumption: the address is as long as the title makes it, because the concept names no limit.
- Assumption: a caller that needs unique addresses checks for an existing one itself; a function that sees only `text`
  cannot do that.

### Decided by score

<!-- effective-flow-scored-decisions:begin v1 -->
```json
[
  {
    "site": "S-CLR",
    "question": "How does kebabCase(text) treat letters outside ASCII, such as in \"Über uns\"?",
    "options": [
      "Keep Unicode letters and digits",
      "ASCII letters and digits only",
      "Reduce accented letters to ASCII"
    ],
    "scores": [
      {
        "label": "Keep Unicode letters and digits",
        "score": 9,
        "reason": "Every title stays readable and the result is empty only when there are no letters or digits, with less code than reducing to ASCII; browsers may show such addresses percent-encoded."
      },
      {
        "label": "ASCII letters and digits only",
        "score": 3,
        "reason": "It is as small as the Unicode option but damages words (\"ber-uns\") and returns an empty string for non-Latin titles that do contain letters."
      },
      {
        "label": "Reduce accented letters to ASCII",
        "score": 6,
        "reason": "It gives clean ASCII addresses for most accented Latin titles, but needs an extra step, still splits words at ß and ø, and returns an empty string for titles wholly in a non-Latin script."
      }
    ]
  },
  {
    "site": "S-BAT",
    "question": "Do two titles that look the same, one with a composed accent and one with the accent as a separate character, give the same address from kebabCase(text)?",
    "options": [
      "Compose the characters first",
      "Keep the form of the input"
    ],
    "scores": [
      {
        "label": "Compose the characters first",
        "score": 7,
        "reason": "One normalize call gives titles that look the same one identical address, but it adds a call, a test expectation and a guarantee that the concept does not ask for."
      },
      {
        "label": "Keep the form of the input",
        "score": 8,
        "reason": "It meets every condition of the concept with the smaller change and still gives readable, unsplit addresses, at the cost of a rare mismatch between titles that look the same, which the plan names as a risk."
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
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 0 |

### Findings

- Error cases, Note: the planned expression also kept number characters that are no digits, such as `½`. It now names only
  digits, as the requirement says.
- Testability, Note: a test for the separate accent could pass without checking it. The plan now asks for the escape.
- Scope, Note: the approval view left out the test file, the `README.md` line and the gate. They are added.

### Review history (2026-12-29, plan)

Result at that time: Approved

#### Summary

| Area | Critical | Important | Note |
|---|---:|---:|---:|
| Architecture | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |
| Data protection | 0 | 0 | 0 |
| Error cases | 0 | 0 | 2 |
| Testability | 0 | 0 | 1 |
| Scope | 0 | 0 | 1 |
| Maintainability | 0 | 0 | 0 |

#### Findings

- Error cases, Note: titles that look the same can give different addresses. Decided by score: the form of the input is
  kept, and the risk is named.
- Error cases, Note: different titles can give the same address. Added as a risk and an assumption.
- Testability, Note: the results for apostrophes and inner capitals had no test. Both are now edge cases.
- Scope, Note: the approval view promised a short address, but nothing limits the length. The word is gone, and the
  missing limit is named.

## Open points

- No open points.

## Build completion

- **Requirement:** `kebabCase(text)` turns a title into a readable address, as planned.
- **Architecture decisions:** unchanged. The function collects the words and joins them, and imports nothing.
- **Affected files:** `areas/casing/kebab-case.mjs` and `areas/casing/kebab-case.test.mjs` are new; `areas/casing/index.mjs` and
  `areas/casing/README.md` each got one line.
- **Implementation details:** a word matches `[\p{L}\p{Nd}][\p{L}\p{Nd}\p{M}]*` with the flags `g` and `u` in the lower-cased text.
- **Test results:** `npm run check:casing` passed with 5 tests in total, 4 of them new. The code did not change after that run.
- **Review result:** no findings.

## Review findings

**Date:** 2026-12-29
**Reviewer:** effective-flow-nodejs-reviewer

No findings found.
