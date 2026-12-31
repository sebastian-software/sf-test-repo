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

## READ-002: The page states the number of words of a text

The page states the number of words of a text. Words are separated by white space and by hyphens inside a word, so each part of a hyphenated word counts as one word. Leading, trailing and repeated hyphens add no word. A hyphen between white space counts as one word. A text without content has 0 words. Below 1,000 words the page states the exact number. From 1,000 words on it states the number rounded down to full hundreds.

### Scenario: Words separated by spaces and line breaks

- WHEN the number of words of a text with `one two` on its first line and `three` on its second line is requested
- THEN the result is 3

Tests: areas/counting/count-words.test.mjs

### Scenario: Hyphenated word

- WHEN the number of words of the text `well-known` is requested
- THEN the result is 2

Tests: areas/counting/count-words.test.mjs

### Scenario: Text without words

- WHEN the number of words of an empty text is requested
- THEN the result is 0

Tests: areas/counting/count-words.test.mjs

### Scenario: Text just below the rounding

- WHEN the page states the number of words of a text with 999 words
- THEN the stated number is 999

Tests: areas/counting/stated-words.test.mjs

### Scenario: Long text

- WHEN the page states the number of words of a text with 1,250 words
- THEN the stated number is 1200

Tests: areas/counting/stated-words.test.mjs
