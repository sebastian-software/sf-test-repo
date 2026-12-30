# Reading information

## READ-001: The reading time is stated in whole minutes

The page states the reading time of a text as its number of words divided by a reading speed of 200 words per minute, rounded up to whole minutes, and 0 minutes for a text without content.

### Scenario: Text with content

- WHEN the reading time of a text with 450 words is requested
- THEN the result is 3

Tests: areas/counting/reading-time.test.mjs

### Scenario: Text without content

- WHEN the reading time of an empty text is requested
- THEN the result is 0

Tests: areas/counting/reading-time.test.mjs
