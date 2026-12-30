// The minutes the page states for a text: every text with content counts as one minute.
export function readingTime(text) {
  return text.trim() === '' ? 0 : 1;
}
