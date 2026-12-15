# Invoicing

## FIXACC-001: Assign an invoice number

An issued invoice carries the next number in its fiscal-year series.

### Scenario: Issue an invoice

- WHEN the issuer saves a new invoice
- THEN the invoice receives the next number

## FIXACC-002: Display the invoice number

The invoice preview displays its assigned number.

### Scenario: View a saved invoice

- WHEN the issuer opens a saved invoice
- THEN the preview displays its number
