/* Interface language. Screens are written in Russian and translated node by node after each render. */
import { uk } from '../i18n/uk.js';
import { en } from '../i18n/en.js';
import { Store } from './store.js';

const DICT = { uk, en };
const COMPOUND = {
  uk: {
    'Сейчас на линии: ': 'Зараз на лінії: ',
    'Завершённые сегодня (': 'Завершені сьогодні (',
    'Новый заказ № ': 'Нове замовлення № ',
    'Нашли: ': 'Знайшли: ',
  },
  en: {
    'Сейчас на линии: ': 'Online now: ',
    'Завершённые сегодня (': 'Finished today (',
    'Новый заказ № ': 'New order No. ',
    'Нашли: ': 'Found: ',
  },
};
const MINUTES = { uk: 'хв', en: 'min' };
const LANGS = { uk: 'УКР', ru: 'РУС', en: 'ENG' };
const LOCALE = { uk: 'uk-UA', ru: 'ru-RU', en: 'en-GB' };

// First visit: the phone's own language. Anyone without Ukrainian or Russian gets English
const guess = () => {
  const wanted = navigator.languages.map(l => l.slice(0, 2));
  return wanted.find(l => Object.hasOwn(LANGS, l)) || (wanted.length ? 'en' : 'uk');
};
let LANG = Store.ls.get('lang', '');
if (!Object.hasOwn(LANGS, LANG)) LANG = guess();

const setLang = l => {
  LANG = l;
  Store.ls.set('lang', l);
};
const nextLang = () => {
  const all = Object.keys(LANGS);
  setLang(all[(all.indexOf(LANG) + 1) % all.length]);
};

// Translates a phrase, keeping surrounding whitespace, closing punctuation and order numbers
const trs = source => {
  const dict = DICT[LANG];
  if (!dict || !source) return source;
  const text = String(source).trim();
  const own = k => Object.hasOwn(dict, k);
  if (own(text)) return String(source).replace(text, () => dict[text]);
  for (const [from, to] of Object.entries(COMPOUND[LANG]))
    if (text.startsWith(from)) return to + trs(text.slice(from.length));
  const numbered = text.match(/^(№ \d+: )(.+)$/);
  if (numbered) return numbered[1] + trs(numbered[2]);
  const ended = text.match(/^([\s\S]*?)([.,:]+)$/);
  if (ended && own(ended[1])) return String(source).replace(text, () => dict[ended[1]] + ended[2]);
  return source;
};

const tr = root => {
  if (!DICT[LANG]) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const value = trs(node.data)
      .replace(/(\d) мин(?![а-яё])/g, `$1 ${MINUTES[LANG]}`)
      .replace(/(\d) км(?![а-яё])/g, LANG === 'en' ? '$1 km' : '$1 км');
    if (value !== node.data) node.data = value;
  }
  for (const el of root.querySelectorAll('[placeholder],[aria-label]'))
    for (const attr of ['placeholder', 'aria-label']) {
      const value = el.getAttribute(attr);
      const translated = value && trs(value);
      if (translated && translated !== value) el.setAttribute(attr, translated);
    }
};

export { LANG, LANGS, LOCALE, nextLang, tr, trs };
