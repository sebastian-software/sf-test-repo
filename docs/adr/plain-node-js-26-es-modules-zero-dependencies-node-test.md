# Plain Node.js 26, ES modules, zero dependencies, node:test

## Status

Active

## Context

greet is a deliberately minimal, end-to-end testable example product for developers
([concept](../concept/2026-12-15-greet-command-line-greeter.md)). It is useful only while it stays
small enough never to get in the way of the workflow it is used to exercise. The platform and
tooling choice constrains every later change, and each extra tool, build step or dependency adds
setup, upgrade work and failure modes the example does not need. The user decided the platform and
stack in the concept clarification.

## Decision

greet is plain JavaScript, written as ES modules and run directly with `node` on the Node.js 26
line, the LTS line as of December 2026. It has no dependencies of any kind: no runtime
dependencies and no development tools such as compilers, formatters, linters or test frameworks.
Tests use the built-in `node:test` runner. The Node.js line is pinned in a version file and in the
package manifest's engine field; the private manifest also declares ES modules and the test
command.

## Considered options

- **TypeScript or another compiled language:** rejected; a build step and a compiler dependency
  cost more than type checking gives one small module.
- **A third-party test framework:** rejected; `node:test` runs the child-process tests the product
  needs without a dependency.
- **Formatters and linters:** rejected; they are development dependencies, which the example
  excludes to stay self-contained.

## Consequences

- Running and testing need only a Node.js 26 installation; there is no install step and nothing to
  keep up to date besides Node.js itself.
- No type checker, formatter or linter guards the code; the tests and code review carry that load.
- Every later change works within these limits or revisits this decision first.

## Review triggers

- A change needs a dependency, a build step, TypeScript or a different module system.
- The Node.js 26 line approaches its end of maintenance.
