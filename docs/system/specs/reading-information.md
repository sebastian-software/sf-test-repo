# Reading information

## READ-001: The reading time is stated in whole minutes

The page states a reading time of 1 minute for every text with content and 0 minutes for a text without content.

### Scenario: Text with content

- WHEN the reading time of a text with 600 words is requested
- THEN the result is 1

Tests: areas/counting/reading-time.test.mjs

### Scenario: Text without content

- WHEN the reading time of an empty text is requested
- THEN the result is 0

Tests: areas/counting/reading-time.test.mjs
