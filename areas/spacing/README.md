# Spacing

Functions for whitespace and lines.

- `collapse(text)` replaces every run of whitespace with one space.
- `indent(text, count)` prefixes nonempty lines with `count` literal spaces and joins lines with LF. It throws `RangeError` unless `count` is a nonnegative integer.
- `splitLines(text)` splits at LF and CRLF, preserving empty lines and all other characters.
- `trimLines(text)` removes trailing literal spaces from each line and joins lines with LF.
