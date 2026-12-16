# Check GitHub squash with approved requirement deltas

**Plan status:** Not implemented
**Source:** Synthetic fixture for Effective Flow #1046
**Recommended workflow:** Bugfix (`effective-flow fix`)
**Base branch:** origin/ef-1046-orzfvx-loose

## Approval view

- Clarify the existing Ada greeting in the disposable fixture.

## Requirement

Make the exact output criterion explicit for this fixture.

## Requirement deltas

### modify GREET-001

Base: 3391bcf4eb68f6bbdc3b9d0b887daa34c8a1b4f65fd6b5ad726e94cce91d364e

```markdown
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
```

## Acceptance criteria

- [ ] The forecast integration includes the approved change to GREET-001.

## Plan review

**Result:** Approved

## Open points

- No open points.
