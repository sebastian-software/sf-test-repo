# AGENTS.md

**Effective Flow project setup:** docs/adr/effective-flow-project-setup.md

A small text library: plain ES modules for Node.js 22 or newer, no dependencies, no build step and
nothing to install. Everything in this repository is written in English.

## Layout

- `areas/<area>/` holds one independent area. An area imports nothing from another area.
- Every function has its own file `areas/<area>/<name>.mjs` and a test file `<name>.test.mjs` beside it.
  `index.mjs` exports it, and the area's `README.md` has one line about it.
- `tools/` holds the checks. A change to an area does not need to touch them.

## Prescribed gate

The complete validation of a change is the combined gate of every area the change touches:

```sh
npm run check:<area>
```

It checks the layout, runs all tests of the area and, where the area has a `sampling.json`, its sampling
check. There is no command for the whole repository. A change outside `areas/` and `tools/` needs no gate.

- Start the gate directly as `npm run check:<area>`, one command per area, without a shell or another
  command around it.
- The gate takes a few seconds. Only the gates of `counting` and `shuffle` take about 40 minutes each, because
  their sampling checks run for that long; they print a line every 30 seconds.
- The workflow `tests` runs all test files on every pull request. It does not replace the gate.
- While you work, run single test files with `node --test areas/<area>/<name>.test.mjs`. They do not
  replace the gate.

Where commands run through a runner with prepared environments, use the environment `ef-wp9-textlib-01aa17`
and let the gate wait at most 120 seconds for admission.
