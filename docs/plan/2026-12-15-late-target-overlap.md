# New overlap while the offer is open

**Plan status:** Not implemented
**Source:** Package 9 synthetic acceptance fixture
**Recommended workflow:** Feature (`effective-flow build`)
**Base branch:** origin/ef-1045-zxm4uc-base

## Approval view

- Intent: The issuer confirms the invoice number when the invoice is issued.
- Modify FIXACC-001. Preserve the existing numbering series and invoice interface.
- Risk: The invoice could receive a new number on retry.

## Requirement

The issuer confirms the invoice number when the invoice is issued.

## Requirement deltas

### modify FIXACC-001

Base: b52167f0a283259a3f975e6661f3350c35273183cbd6ac35ec3f9eba4a1327d7

```markdown
## FIXACC-001: Assign an invoice number

The issuer confirms the invoice number when the invoice is issued.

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
