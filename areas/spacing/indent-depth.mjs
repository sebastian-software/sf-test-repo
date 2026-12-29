import { expandTabs } from './expand-tabs.mjs';

// Measures leading spaces and tabs in columns.
export function indentDepth(line, tabWidth) {
  const [prefix] = line.match(/^[ \t]*/);
  return expandTabs(prefix, tabWidth).length;
}
