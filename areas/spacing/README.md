# Spacing

Functions for whitespace and lines.

- `collapse(text)` replaces every run of whitespace with one space.
- `indentLines(text, count)` prefixes each non-empty line, including whitespace-only lines, with `count` ASCII spaces and preserves LF and CRLF line endings. It throws a `RangeError` if `count` is not a non-negative integer or the result exceeds the runtime's string length limit.
- `trimEnds(text)` removes trailing ASCII spaces and tabs from each line while preserving LF and CRLF line endings.
