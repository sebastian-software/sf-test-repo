# greet: a minimal command-line greeter, an end-to-end testable example product for developers

## State

Pre-implementation — first plan: [Thin end-to-end greeting slice](../plan/2026-12-15-thin-end-to-end-greeting-slice.md)

## Glossary

- [Command line](glossary.md#command-line)

## Architecture

- [Product boundary](architecture.md#product-boundary)
- [Entry module](architecture.md#entry-module)
- [Package manifest](architecture.md#package-manifest)
- [Child-process tests](architecture.md#child-process-tests)
- [Greeting a name](architecture.md#greeting-a-name)
- [Rejecting a usage error](architecture.md#rejecting-a-usage-error)

## Decisions

- [Effective Flow project setup](../adr/effective-flow-project-setup.md) — The project's tracked Effective Flow configuration lives in this one living setup record.
- [Plain Node.js 26, ES modules, zero dependencies, node:test](../adr/plain-node-js-26-es-modules-zero-dependencies-node-test.md) — greet is plain JavaScript as ES modules on Node.js 26, with no dependencies of any kind and tests on the built-in `node:test` runner.
