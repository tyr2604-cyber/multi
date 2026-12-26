/* Template tag for HTML strings: lets a template span several lines without adding whitespace to the page. */
const compact = new WeakMap();

const markup = (strings, ...values) => {
  let parts = compact.get(strings);
  if (!parts) compact.set(strings, (parts = strings.map(s => s.replace(/\s*\n\s*/g, ''))));
  return parts.reduce((html, part, i) => html + values[i - 1] + part);
};

export { markup };
