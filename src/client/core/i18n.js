/* Interface language. Screens are written in English and translated node by node after each render. */
import { interfaceDe } from '../i18n/de.js';
import { catalogueDe } from '../i18n/de-catalogue.js';
import { Store } from './store.js';

const LANGS = { de: 'DE', en: 'EN' };
const LOCALE = { de: 'de-DE', en: 'en-IE' };
const DICT = { de: { ...catalogueDe, ...interfaceDe } };
// Phrases that end with a number or a name
const PREFIXES = {
  de: {
    'Online now: ': 'Jetzt online: ',
    'Finished today (': 'Heute abgeschlossen (',
    'New order No. ': 'Neue Bestellung Nr. ',
    'New ride No. ': 'Neue Fahrt Nr. ',
    'New application: ': 'Neue Bewerbung: ',
    'Courier needed: ': 'Kurier gesucht: ',
    'Found: ': 'Gefunden: ',
    'Invalid field: ': 'Ungültiges Feld: ',
    'Check the number: ': 'Prüfen Sie die Zahl: ',
    'Table ': 'Tisch ',
    'Rating ': 'Bewertung ',
    'Due ': 'Offen ',
  },
};

// First visit: the phone's own language. Everyone without German gets English
const guess = () => (navigator.languages.some(l => l.startsWith('de')) ? 'de' : 'en');
let LANG = Store.ls.get('lang', '');
if (!Object.hasOwn(LANGS, LANG)) LANG = guess();

const nextLang = () => {
  const all = Object.keys(LANGS);
  LANG = all[(all.indexOf(LANG) + 1) % all.length];
  Store.ls.set('lang', LANG);
};

const euros = Object.fromEntries(
  Object.entries(LOCALE).map(([lang, locale]) => [
    lang,
    new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }),
  ]),
);
const euro = amount => euros[LANG].format(+amount || 0);
const decimal = value => (+value || 0).toLocaleString(LOCALE[LANG]);

// Translates a phrase, keeping surrounding whitespace, closing punctuation and order numbers
const trs = source => {
  const dict = DICT[LANG];
  if (!dict || !source) return source;
  const text = String(source).trim();
  const own = k => Object.hasOwn(dict, k);
  if (own(text)) return String(source).replace(text, () => dict[text]);
  for (const [from, to] of Object.entries(PREFIXES[LANG]))
    if (text.startsWith(from)) return to + trs(text.slice(from.length));
  const numbered = text.match(/^No\. (\d+)(: )?(.*)$/);
  if (numbered) return `Nr. ${numbered[1]}${numbered[2] || ''}${trs(numbered[3])}`;
  const ended = text.match(/^([\s\S]*?)([.,:]+)$/);
  if (ended && own(ended[1])) return String(source).replace(text, () => dict[ended[1]] + ended[2]);
  return source;
};

const tr = root => {
  if (!DICT[LANG]) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const value = trs(node.data).replace(/(\d) min\b/g, '$1 Min');
    if (value !== node.data) node.data = value;
  }
  for (const el of root.querySelectorAll('[placeholder],[aria-label]'))
    for (const attr of ['placeholder', 'aria-label']) {
      const value = el.getAttribute(attr);
      const translated = value && trs(value);
      if (translated && translated !== value) el.setAttribute(attr, translated);
    }
};

export { LANG, LANGS, LOCALE, decimal, euro, nextLang, tr, trs };
