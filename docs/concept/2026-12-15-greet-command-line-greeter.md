# greet command-line greeter

**Concept status:** Elaborated
**Source:** effective-flow concept

## Approval view

- **User outcome:** a developer runs `node greet.js <name>` and sees exactly `Hello, <name>!` on
  standard output, exit code 0.
- **Usage errors:** a missing name, an empty or whitespace-only name, more than one argument, or
  an argument starting with `-` prints one fixed usage line on standard error, nothing on
  standard output, exit code 1.
- **Purpose:** a deliberately minimal, end-to-end testable example product for developers.
- **First version:** greeting one name and the usage errors above; a short README.
- **Non-goals:** no localization, no npm publication or release process, no configuration
  (files, environment variables, colors), no `bin` entry or global install, no dependencies of
  any kind, no CI workflow.
- **Decisions (user):** plain Node.js 26 (the LTS line as of December 2026), ES modules, zero
  dependencies, tests with the built-in `node:test` runner; the edge-case rules above.
- **Risks:** low; scope creep beyond a single greeting; no CI means the pull request carries no
  automated check, so tests run locally.
- **Expected checks:** child-process tests compare the full standard output, the full standard
  error and the exit code for the greeting and for each usage error.

## Problem and motivation

Developers need a product small enough that the product itself never gets in the way when they
exercise a workflow from idea to delivered change (proposal, derived from the user's "demo or
fixture product"). The repository holds no product code yet (verified: repository contents), so
there is nothing to build, test or deliver end to end. A tiny greeting command gives a real,
runnable program with observable behavior and a clear test surface while staying trivially
understandable.

## Target users and use cases

Source: user decision in the clarification.

- **Developer in a terminal:** runs the command with a name and reads the greeting.
- **Developer in a terminal:** runs the command wrongly (no name, an empty name, several words
  without quotes, or a flag) and is told how to call it.

## Solution sketch

`greet` is a command-line program that the developer starts with `node greet.js <name>` (the file
name is a proposal); it is not a globally installed executable. Given exactly one non-empty
argument that does not start with `-`, it prints `Hello, <name>!` followed by a newline to
standard output and exits with code 0. The argument is printed unchanged, surrounding
whitespace included. A name with spaces is passed in quotes (`"Ada Lovelace"`).

In every other case — no argument, an empty or whitespace-only argument, more than one argument,
or an argument starting with `-` (such as `--help`, `-h` or `--`) — it prints one fixed usage
line, for example `Usage: node greet.js <name>`, to standard error, prints nothing to standard
output, and exits with code 1 (user decisions in the clarification and the deep review). Nothing
else happens: no state is kept, no file or network is touched.

## Scope

### In scope (first version)

Source: user decisions in the clarification and the deep review.

- Greeting exactly one name argument as `Hello, <name>!` plus newline on standard output, empty
  standard error, exit code 0.
- One fixed usage line on standard error, empty standard output and exit code 1 for a missing,
  empty or whitespace-only name, for more than one argument, and for an argument starting with
  `-`.
- Automated child-process tests with `node:test` that compare full stream contents and the exit
  code for every case above, run through the repository's test command.
- A short README section: how to run the command, how to run the tests, the required Node.js
  version.

### Non-goals

The exclusions are the user's decision; the one-line reasons are proposals.

- Localization or other languages: English only keeps the product minimal.
- Publishing to npm or any release process: the product is an example, not a distributed tool.
- Configuration files, environment variables, options such as `--help`, or colored output:
  nothing to configure keeps the behavior fully determined by the argument.
- A `bin` entry or a global install: the command is run through `node`.
- Dependencies of any kind, runtime or development (formatters, linters): the example stays
  self-contained.
- A CI workflow: tests run locally through the repository's test command.

## Technical direction

- **Platform (user decision):** Node.js 26, the LTS line as of December 2026, pinned in a version
  file and in the package manifest's engine field (proposal), run directly with `node`.
- **Stack (user decision):** plain JavaScript as ES modules, because one small file needs no
  build step; the built-in `node:test` runner, because tests then need no dependency.
- **Coarse architecture (proposal):** a single small Node module with no dependencies, plus a
  minimal private package manifest that declares ES modules, the engine and the test command; it
  carries no `bin` entry, and being private also guards the no-publication non-goal.
- **External systems:** none.
- **Data outline:** the only input is the one name argument; the only outputs are one line of text
  on one stream and the exit code. The argument is printed unchanged and not sanitized; caller and
  reader are the same local user, so no trust boundary is crossed. Nothing is stored or logged.
- **ADR candidate:** "Plain Node.js 26, ES modules, zero dependencies, `node:test`" — durable,
  constrains all later work and has real trade-offs (no tooling, no TypeScript). The CLI contract
  and the edge-case rules are owned by the tests and the non-goals by this concept, so they are no
  ADR candidates.

## Risks and open questions

- Scope creep beyond a single greeting (options, formats, languages) would defeat the purpose of
  a minimal example; the non-goals guard against it.
- Without CI the pull request carries no automated check; the merge relies on the local test run
  recorded by the delivering workflow.
- A name that starts with `-` cannot be greeted; accepted as the cost of clear usage errors.

## Roadmap and work packages

1. **WP1 — thin end-to-end greeting slice.**
   - Goal: a runnable, tested greeting for one name.
   - Rough scope: minimal private package manifest (ES modules, engine Node.js 26, test command),
     Node.js version file, the entry module, one child-process test for `node greet.js Ada`.
   - Done when: standard output is exactly `Hello, Ada!` plus newline, standard error is empty,
     the exit code is 0, and the repository test command passes.
   - Depends on: nothing.
   - Handoff: `effective-flow plan "WP1 thin end-to-end greeting slice of the greet command-line greeter (docs/concept/2026-12-15-greet-command-line-greeter.md): package manifest, Node.js 26 pin, entry module and a child-process test for a single name"`
2. **WP2 — usage errors.**
   - Goal: every invalid call ends in the fixed usage line.
   - Rough scope: missing, empty or whitespace-only name, more than one argument, an argument
     starting with `-`; one test per case.
   - Done when: each case shows the usage line on standard error, empty standard output and exit
     code 1, and the test command passes.
   - Depends on: WP1.
   - Handoff: `effective-flow plan "WP2 usage errors of the greet command-line greeter (docs/concept/2026-12-15-greet-command-line-greeter.md): fixed usage line on stderr and exit 1 for missing, empty, extra and flag-like arguments, with tests"`
3. **WP3 — developer README.**
   - Goal: a developer can run and test the command from the README alone.
   - Rough scope: README section on running the command, running the tests and the required
     Node.js version.
   - Done when: the README commands match the tests and the pinned version.
   - Depends on: WP2 (may be merged into WP2).
   - Handoff: `effective-flow plan "WP3 developer README of the greet command-line greeter (docs/concept/2026-12-15-greet-command-line-greeter.md): how to run, how to test, required Node.js version"`

## Concept review

**Result:** Approved

| Area                  | Critical | Important | Note |
| --------------------- | -------- | --------- | ---- |
| Product fit           | 0        | 0         | 0    |
| Scope                 | 0        | 1         | 3    |
| Technical feasibility | 0        | 0         | 2    |
| Data and security     | 0        | 0         | 1    |
| Risks                 | 0        | 0         | 1    |
| Roadmap               | 0        | 0         | 2    |

Findings:

- **Important — Scope:** edge-case input handling (several arguments, empty name, whitespace) was
  open and blocked exact checks. Decided by the user: extra arguments and empty or whitespace-only
  names are usage errors; any other name is printed unchanged.
- **Note — Scope:** flag-like arguments (`--help`, `-h`, `--`) were not covered. Decided by the
  user: an argument starting with `-` is a usage error.
- **Note — Scope:** acceptance criteria lacked the invocation, the line ending and the usage
  line. Incorporated: `node greet.js <name>`, newline-terminated output, one fixed usage line,
  full-stream comparison.
- **Note — Scope:** development tooling and CI were unstated. Decided by the user: zero
  dependencies of any kind and no CI workflow.
- **Note — Technical feasibility:** ES modules need a package manifest or `.mjs` files.
  Incorporated: a minimal private manifest without a `bin` entry.
- **Note — Technical feasibility:** "current LTS" was not pinned. Incorporated: Node.js 26, pinned
  in a version file and the engine field.
- **Note — Data and security:** the unsanitized echo of the argument was implicit. Incorporated
  into the data outline.
- **Note — Risks:** the approval view had to follow the decisions. Incorporated.
- **Note — Roadmap:** ADR candidates were not named. Incorporated in the technical direction.
- **Note — Roadmap:** the roadmap was empty. Incorporated as three ordered work packages.
- **Note — wording (style only, from the self-check):** the roadmap empty state named the
  placeholder `<concept-file>`; not applied, because the concept contract prescribes that exact
  empty state; it is now replaced by the roadmap.

## Open points

- No open points.
