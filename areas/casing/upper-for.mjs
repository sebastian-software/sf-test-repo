// Upper-cases a text by the rules of the given locale, a language tag such as `tr`.
export function upperFor(text, locale) {
  return text.toLocaleUpperCase(locale);
}
