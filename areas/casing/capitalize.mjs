// Upper-cases the first character and leaves the rest as it is.
export function capitalize(text) {
  const [first = '', ...rest] = text;
  return first.toUpperCase() + rest.join('');
}
