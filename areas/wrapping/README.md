# Wrapping

Functions that break text at a width.

- `hardWrap(text, width)` breaks a text at the width, also inside words.
- `softWrap(text, width)` breaks one paragraph between words; a longer word stays whole, and every run of whitespace, line breaks included, counts as one gap.
