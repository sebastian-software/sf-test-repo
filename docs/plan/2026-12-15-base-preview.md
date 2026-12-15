# Target preview update

**Plan status:** Not implemented
**Source:** Package 9 synthetic acceptance fixture
**Recommended workflow:** Feature (`effective-flow build`)
**Base branch:** origin/ef-1045-zxm4uc-base

## Approval view

- Intent: The preview displays and labels the invoice number.
- Modify FIXACC-002. Preserve the existing numbering series and invoice interface.
- Risk: The invoice could receive a new number on retry.

## Requirement

The preview displays and labels the invoice number.

## Requirement deltas

### modify FIXACC-002

Base: 36f7fdb4ffa74b483dbe67f1b3981e1bdbddb75f90eab52dbe9d235dc7f5e469

```markdown
## FIXACC-002: Display the invoice number

The preview displays and labels the invoice number.

### Scenario: Display a saved invoice number

- WHEN the issuer saves and opens an invoice
- THEN the assigned number remains available in the preview
```

## Acceptance criteria

- [ ] A saved invoice displays its assigned number in the preview.

## Validation plan

- Open a saved invoice and verify the preview displays the assigned number.

## Plan review

**Result:** Approved

### Summary

Synthetic settled plan for package 9 acceptance.

### Findings

- No findings.

## Open points

- No open points.
