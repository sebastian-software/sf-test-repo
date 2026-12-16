# Command line

## GREET-001: Greets one name

Started as `node greet.js <name>` with exactly one name that is not empty, not whitespace-only and does not start with `-`, greet writes `Hello, <name>!` followed by one newline to standard output, with the name printed unchanged, writes nothing to standard error and exits with code 0.

### Scenario: Greeting Ada

- WHEN a developer runs `node greet.js Ada`
- THEN standard output is exactly `Hello, Ada!` followed by one newline
- AND no additional output is printed
- AND standard error is empty
- AND the exit code is 0

### Scenario: Name printed unchanged

- WHEN a developer runs `node greet.js " Ada Lovelace "`
- THEN standard output is exactly `Hello,  Ada Lovelace !` followed by one newline
- AND standard error is empty
- AND the exit code is 0
- AND the exact spacing of the input name is preserved
