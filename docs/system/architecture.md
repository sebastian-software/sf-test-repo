# Architecture overview

The repository holds no product code yet; this overview describes the architecture the approved
[concept](../concept/2026-12-15-greet-command-line-greeter.md) sets. The first plan builds the
greeting flow; the usage-error flow follows in a later work package.

## Boundaries

### Product boundary

Inside: the entry module, the package manifest, the Node.js version file and the tests, all run
locally with `node`. Outside: everything else; greet touches no network and no file, keeps no
state, and has no external system, npm publication, global install or CI. The only crossing is the
process boundary: the developer's shell passes the command-line arguments in and receives standard
output, standard error and the exit code. The developer owns that call and its input, so no trust
boundary is crossed and the name is printed unsanitized.

## Components

### Entry module

Turns the command-line arguments into either the greeting or the usage line and sets the exit
code. Source: `greet.js`.

### Package manifest

Declares the private package: ES modules, the Node.js 26 engine and the test command, with no
dependencies and no `bin` entry. Source: `package.json`; the Node.js version is also pinned in
`.nvmrc`.

### Child-process tests

Start the entry module as a child process with `node:test` and compare the full standard output,
the full standard error and the exit code. Source: `test/`.

## Flows

### Greeting a name

Trigger: `node greet.js <name>` with exactly one name that is not empty, not whitespace-only and
does not start with `-`. Passes: the entry module. Result: the greeting on standard output, nothing
on standard error, exit code 0.

### Rejecting a usage error

Trigger: a call of greet that is a usage error. Passes: the entry module. Result: the usage line on
standard error, nothing on standard output, exit code 1.
