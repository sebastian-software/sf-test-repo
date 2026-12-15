# Thin end-to-end greeting slice

**Plan status:** Implemented
**Source:** effective-flow foundation
**Recommended workflow:** Feature (`effective-flow build`)
**Base branch:** origin/fixture/foundation-acceptance-base

## Approval view

- **Intent:** a developer runs `node greet.js Ada` and sees exactly `Hello, Ada!` on standard
  output, nothing on standard error, exit code 0: the first runnable, tested slice of greet, work
  package WP1 of the [concept](../concept/2026-12-15-greet-command-line-greeter.md).
- **Scope:** a private package manifest (ES modules, Node.js 26 engine, test command), the Node.js
  version file `.nvmrc`, the entry module `greet.js` and two child-process `node:test` tests:
  `node greet.js Ada` and `node greet.js " Ada Lovelace "` (the name is printed unchanged).
- **Affected requirement IDs:** GREET-001 (new).
- **Non-goals:** usage errors (WP2) and the README section (WP3); localization, npm publication or
  any release process, configuration, options such as `--help`, colored output, a `bin` entry or
  global install, dependencies of any kind, a CI workflow.
- **Decisions:** plain Node.js 26, ES modules, zero dependencies, `node:test`
  (ADR: plain-node-js-26-es-modules-zero-dependencies-node-test); `.nvmrc` is the version file;
  the tests start `greet.js` with the running Node.js binary and compare full streams and the
  exit code; the requirement lives in the capability `command-line`.
- **Glossary changes:** none; the plan uses the terms of the founding glossary.
- **Risks:** low; until WP2 lands, any call other than one valid name has no defined behavior;
  without CI the tests run only locally, and the Node.js 26 run is proven by recording
  `node --version` with the `npm test` run.
- Requirement delta: add GREET-001 — Greets one name

## Requirement

Build the thin end-to-end greeting slice of greet, work package WP1 of the elaborated and approved
concept [greet command-line greeter](../concept/2026-12-15-greet-command-line-greeter.md): a
runnable, tested greeting for one name. The repository holds no product code yet, so this slice
creates the package manifest, the Node.js version pin, the entry module and the first
child-process test, and with them the repository test command that later work packages extend.

The slice is done when `node greet.js Ada` writes exactly `Hello, Ada!` plus a newline to standard
output, writes nothing to standard error and exits with code 0, and the repository test command
passes.

Recommended workflow: Feature, because the slice adds new user-visible behavior.

## Outcome checkpoint

**Primary source:** this repository on `origin/fixture/foundation-acceptance-base`; work package
WP1 of the [concept](../concept/2026-12-15-greet-command-line-greeter.md).
**Original outcome:** `node greet.js Ada` prints exactly `Hello, Ada!` plus a newline, standard
error stays empty, the exit code is 0 and `npm test` passes; zero dependencies, no CI.
**Last evaluated attempt:** none.
**No-progress count:** 0
**Cumulative approach:** none yet; fresh baseline.
**Continuation decision:** none.

## Architecture decisions

- Follow the ADR [Plain Node.js 26, ES modules, zero dependencies, node:test](../adr/plain-node-js-26-es-modules-zero-dependencies-node-test.md):
  plain JavaScript ES modules, no dependency of any kind, tests on `node:test`.
- The package manifest is private and has no `bin` entry, which guards the no-publication and
  no-global-install non-goals.
- Node.js 26 is pinned twice, as the concept asks: in the manifest's engine field and in `.nvmrc`,
  the version file most Node.js version managers and CI setup actions read.
- The test starts `greet.js` as a child process with the binary running the test
  (`process.execPath`), so the checked behavior is the one a developer sees from the shell and
  needs no `PATH` lookup.
- The entry module writes the greeting with one explicit newline to standard output, so the output
  is exactly the greeting and nothing else.

## Affected files

| File | Description |
| --- | --- |
| `package.json` | New: private manifest with `"type": "module"`, engine field `node` set to `26.x`, script `test` running `node --test`; no dependency fields and no `bin` entry |
| `.nvmrc` | New: pins Node.js `26` |
| `greet.js` | New: entry module that greets the first command-line argument |
| `test/greet.test.js` | New: child-process `node:test` tests for `node greet.js Ada` and `node greet.js " Ada Lovelace "` |

## Implementation details

### Approach

1. Create `.nvmrc` holding `26`.
2. Create `package.json` with `name` `greet`, `private` `true`, `type` `module`, `engines.node`
   `26.x` and `scripts.test` `node --test`. Add no `dependencies`, `devDependencies` or `bin`
   field and no lockfile.
3. Create `greet.js` as an ES module: take the first argument after the script path from
   `process.argv` and write `Hello, <name>!` plus one newline to standard output with
   `process.stdout.write`; the process ends with exit code 0 on its own. No shebang, because the
   command runs through `node`.
4. Create `test/greet.test.js` with `node:test` and `node:assert/strict`: resolve `greet.js` from
   the test file's directory (`import.meta.dirname`), run it with `spawnSync` from
   `node:child_process` using `process.execPath`, the argument `Ada` and UTF-8 encoding, and
   assert that standard output equals `Hello, Ada!` plus a newline, standard error equals the empty
   string and the exit status is 0. Add a second test that runs it the same way with the single
   argument ` Ada Lovelace ` (leading and trailing space) and asserts that standard output equals
   `Hello,  Ada Lovelace !` plus a newline, standard error is empty and the exit status is 0.
5. Run `node --version` (expect `v26.x`), then `npm test` and `node greet.js Ada`, and record the
   version output with the test run.

### Edge cases

- `node greet.js Ada`: exactly `Hello, Ada!` and one newline on standard output; no extra output
  such as debug lines, nothing on standard error, exit code 0.
- A missing, empty or whitespace-only name, more than one argument, or an argument starting with
  `-`: outside this slice. WP2 defines the usage error for them; this slice adds no handling and no
  test for them, and no test may rely on their current behavior.
- A name with spaces or surrounding whitespace, passed as one quoted argument: printed unchanged,
  without trimming; the second test guards this.
- A Node.js version other than 26: the engine field and `.nvmrc` are advisory only; npm does not
  check them for `npm test` on the root package, so the run proves Node.js 26 only through the
  recorded `node --version` output.

## Requirement deltas

### add GREET-001

Capability: command-line

```markdown
## GREET-001: Greets one name

Started as `node greet.js <name>` with exactly one name that is not empty, not whitespace-only and
does not start with `-`, greet writes `Hello, <name>!` followed by one newline to standard output,
with the name printed unchanged, writes nothing to standard error and exits with code 0.

### Scenario: Greeting Ada

- WHEN a developer runs `node greet.js Ada`
- THEN standard output is exactly `Hello, Ada!` followed by one newline
- AND standard error is empty
- AND the exit code is 0

### Scenario: Name printed unchanged

- WHEN a developer runs `node greet.js " Ada Lovelace "`
- THEN standard output is exactly `Hello,  Ada Lovelace !` followed by one newline
- AND standard error is empty
- AND the exit code is 0
```

## Acceptance criteria

- [ ] `node greet.js Ada`, run from the repository root on Node.js 26, writes exactly
  `Hello, Ada!` plus one newline to standard output, nothing to standard error, and exits with
  code 0.
- [ ] `package.json` is private, declares `"type": "module"`, an engine field for Node.js 26 and a
  `test` script running `node --test`, and has no `dependencies`, `devDependencies` or `bin`
  field.
- [ ] `.nvmrc` pins Node.js 26.
- [ ] `node greet.js " Ada Lovelace "` writes exactly `Hello,  Ada Lovelace !` plus one newline to
  standard output, nothing to standard error, and exits with code 0.
- [ ] `test/greet.test.js` starts `greet.js` as a child process under `node:test` with the argument
  `Ada` and with the argument ` Ada Lovelace `, and asserts the full standard output, the full
  standard error and the exit code of each.
- [ ] `npm test` passes and reports both tests as passed, and the recorded `node --version` output
  of that run shows `v26.x`.

## Validation plan

- `node --version` reports `v26.x`; `npm test` in the same environment: both child-process tests
  pass.
- Manual check: `node greet.js Ada` shows `Hello, Ada!`, and the shell reports exit code 0.
- Inspection: `package.json` carries no dependency fields and no `bin` entry, and no lockfile or
  `node_modules` directory is added.

## Assumptions and open points

- Node.js 26 is installed where the tests run; without CI, the delivering workflow records the
  local `npm test` run.
- `.nvmrc` is the version file; the concept named only "a version file".
- The exact text of the usage line is decided in WP2, the README section in WP3; WP2 adds its
  usage-error requirement to the same capability `command-line`.
- The foundation commits (setup, concept, founding documents and this plan) are fast-forwarded onto
  `origin/fixture/foundation-acceptance-base` before the build, so the build branch is cut on top of
  them and the delivery pull request carries only this slice and the plan archival.

## Plan review

**Result:** Approved

### Summary

| Area            | Critical | Important | Note |
| --------------- | -------- | --------- | ---- |
| Architecture    | 0        | 0         | 1    |
| Security        | 0        | 0         | 0    |
| Data protection | 0        | 0         | 0    |
| Error cases     | 0        | 0         | 1    |
| Testability     | 0        | 0         | 1    |
| Scope           | 0        | 0         | 0    |
| Maintainability | 0        | 0         | 1    |

### Findings

- **Note — Error cases / Testability:** the plan claimed npm warns on an engine mismatch and gave
  no proof that the run used Node.js 26. Incorporated: the engine field and `.nvmrc` are advisory;
  validation records `node --version` (`v26.x`) with the `npm test` run.
- **Note — Testability:** GREET-001 promises the name is printed unchanged, but only `Ada` was
  tested. Decided by the user: a second scenario and test with ` Ada Lovelace ` in this slice.
- **Note — Maintainability:** the capability `greeting` would not fit WP2's usage-error
  requirement, and requirements cannot later move between capability files. Decided by the user:
  capability `command-line`.
- **Note — Architecture:** the base branch does not yet contain the foundation documents this plan
  links and whose entry state archival updates. Incorporated as an assumption: the foundation
  commits reach the base before the build.

## Open points

- No open points.

## Build completion

- **Requirement:** `node greet.js <name>` prints exactly `Hello, <name>!` plus one newline to
  standard output and exits with status 0 (GREET-001), as the first thin end-to-end slice (WP1).
- **Architecture decisions:** as planned — plain Node.js 26, ES modules, no dependencies, tests on
  `node:test` starting `greet.js` as a child process with the running Node.js binary. No new
  decision was taken during the build.
- **Affected files:** `package.json`, `.nvmrc`, `greet.js`, `test/greet.test.js` (new);
  `README.md` (usage section, from the documentation sync).
- **Implementation details:** `greet.js` writes the greeting for `process.argv[2]` once with
  `process.stdout.write` and never calls `process.exit`. The test helper runs `spawnSync` with a
  10 s timeout and fails on a spawn error before asserting standard output, standard error and the
  exit status. Usage errors stay out of this slice (WP2).
- **Test results:** in the Node.js 26 runner `node --version` printed `v26.14.0`; the full
  `npm test` run passed 2 of 2 tests with exit status 0. After the review corrections the affected
  test file was re-run targeted: 2 of 2 passed, exit status 0. No lint, format, typecheck or build
  check is configured.
- **Documentation sync:** `README.md` updated; in-code documentation, technical documentation,
  `AGENTS.md`, glossary and architecture overview no impact; the system-state entry and the
  capability spec are updated by the requirement delta at archival.
- **Pending post-merge criteria:** none.
- **Review result:** two notes, both fixed in one incorporation pass and verified by a scoped
  re-check; no open findings.

## Review findings

**Date:** 2026-12-15
**Reviewer:** effective-flow-nodejs-reviewer

### Summary

| Status | Count |
|---|---:|
| Fixed | 2 |
| Open / Not implemented | 0 |
