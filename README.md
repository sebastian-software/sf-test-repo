# sf-test-repo

A small text library without dependencies, used to try out development workflows.

The library consists of independent areas under `areas/`. Each area has an `index.mjs` with its public
functions, one file per function, one test file beside it and a short `README.md`.

| Area       | Content                                    |
| ---------- | ------------------------------------------ |
| `casing`   | Upper and lower case of words              |
| `counting` | Counting lines and words                   |
| `notes`    | Notes of a public page, stored as files    |
| `padding`  | Filling a line up to a width               |
| `shuffle`  | Reordering characters without losing any   |
| `snippets` | Snippets of a public page, stored as files |
| `spacing`  | Whitespace and lines                       |
| `wrapping` | Breaking text at a width                   |

Requires Node.js 22 or newer. `AGENTS.md` describes the checks.

The areas are independent of each other.
