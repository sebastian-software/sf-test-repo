// Splits on LF and CRLF, preserving empty lines and all other characters.
export function splitLines(text) {
  return text.split(/\r?\n/);
}
