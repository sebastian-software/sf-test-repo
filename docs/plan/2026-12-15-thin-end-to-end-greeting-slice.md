# Thin end-to-end greeting slice

**Plan status:** Not implemented
**Source:** effective-flow foundation
**Recommended workflow:** Feature (`effective-flow build`)
**Base branch:** origin/fixture/foundation-acceptance-base

## Approval view

- **Intent:** a developer runs `node greet.js Ada` and sees exactly `Hello, Ada!` on standard
  output, nothing on standard error, exit code 0: the first runnable, tested slice of greet, work
  package WP1 of the [concept](../concept/2026-12-15-greet-command-line-greeter.md).
- **Scope:** a private package manifest (ES modules, Node.js 26 engine, test command), the Node.js
  version file `.nvmrc`, the entry module `greet.js` and one child-process `node:test` test for
  `node greet.js Ada`.
- **Affected requirement IDs:** GREET-001 (new).
- **Non-goals:** usage errors (WP2) and the README section (WP3); localization, npm publication or
  any release process, configuration, options such as `--help`, colored output, a `bin` entry or
  global install, dependencies of any kind, a CI workflow.
- **Decisions:** plain Node.js 26, ES modules, zero dependencies, `node:test`
  (ADR: plain-node-js-26-es-modules-zero-dependencies-node-test); `.nvmrc` is the version file;
  the test starts `greet.js` with the running Node.js binary and compares full streams and the
  exit code.
- **Glossary changes:** none; the plan uses the terms of the founding glossary.
- **Risks:** low; until WP2 lands, any call other than one valid name has no defined behavior;
  without CI the test runs only locally.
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
| `test/greet.test.js` | New: child-process `node:test` test for `node greet.js Ada` |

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
   string and the exit status is 0.
5. Run `npm test` and `node greet.js Ada` on Node.js 26.

### Edge cases

- `node greet.js Ada`: exactly `Hello, Ada!` and one newline on standard output; no extra output
  such as debug lines, nothing on standard error, exit code 0.
- A missing, empty or whitespace-only name, more than one argument, or an argument starting with
  `-`: outside this slice. WP2 defines the usage error for them; this slice adds no handling and no
  test for them, and no test may rely on their current behavior.
- A Node.js version other than 26: the engine field and `.nvmrc` name the expected version; npm
  only warns on an engine mismatch, so running on Node.js 26 is the developer's responsibility.

## Requirement deltas

### add GREET-001

Capability: greeting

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
```

## Acceptance criteria

- [ ] `node greet.js Ada`, run from the repository root on Node.js 26, writes exactly
  `Hello, Ada!` plus one newline to standard output, nothing to standard error, and exits with
  code 0.
- [ ] `package.json` is private, declares `"type": "module"`, an engine field for Node.js 26 and a
  `test` script running `node --test`, and has no `dependencies`, `devDependencies` or `bin`
  field.
- [ ] `.nvmrc` pins Node.js 26.
- [ ] `test/greet.test.js` starts `greet.js` with the argument `Ada` as a child process under
  `node:test` and asserts the full standard output, the full standard error and the exit code.
- [ ] `npm test` passes on Node.js 26 and reports the test above as passed.

## Validation plan

- `npm test` on Node.js 26: the child-process test passes.
- Manual check: `node greet.js Ada` shows `Hello, Ada!`, and the shell reports exit code 0.
- Inspection: `package.json` carries no dependency fields and no `bin` entry, and no lockfile or
  `node_modules` directory is added.

## Assumptions and open points

- Node.js 26 is installed where the tests run; without CI, the delivering workflow records the
  local `npm test` run.
- `.nvmrc` is the version file; the concept named only "a version file".
- The exact text of the usage line is decided in WP2, the README section in WP3.

## Open points

- No open points.
