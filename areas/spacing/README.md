# Spacing

Functions for whitespace and lines.

- `collapse(text)` replaces every run of whitespace with one space.
- `expandTabs(text, tabWidth)` replaces tabs with spaces to the next stop, using a full width at a stop. It counts Unicode code points and resets columns at LF and CRLF. It joins lines with LF and preserves lone carriage returns. A later call reads a retained CR followed by LF as CRLF. It throws `RangeError` for a width other than a positive integer or an expansion beyond the runtime’s string limit.
- `indent(text, count)` prefixes nonempty lines with `count` literal spaces and joins lines with LF. It throws `RangeError` unless `count` is a nonnegative integer.
- `indentDepth(line, tabWidth)` returns the column count of the leading literal spaces and tabs, using `expandTabs` tab stops. It measures the entire prefix on whitespace-only lines and returns zero for an empty line. It throws `RangeError` for a width other than a positive integer or an expansion beyond the runtime’s string limit.
- `splitLines(text)` splits at LF and CRLF, preserving empty lines and all other characters.
- `trimLines(text)` removes trailing literal spaces from each line and joins lines with LF.
