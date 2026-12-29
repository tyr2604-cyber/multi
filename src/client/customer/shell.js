/* Frame, tabs and state shared by the customer screens. */
import { markup } from '../core/markup.js';
import { canInstall } from '../core/install.js';
import { Store } from '../core/store.js';
import { lines, stepper } from './partner.js';
import * as TK from '../../shared/rules.js';
import * as PH from '../core/photos.js';
import { LANG, LANGS } from '../core/i18n.js';
import * as UI from '../core/ui.js';
import { S, acts, esc, ico, money, open } from '../core/ui.js';

const cart = Store.ls.get('cart', { pid: '', n: {} });
const favs = new Set(Store.ls.get('favs', []));
const saveCart = () => Store.ls.set('cart', cart);
const count = () => lines().reduce((a, i) => a + i.n, 0); // Hidden and deleted dishes do not count
// Outside working hours: the menu stays visible and a table can still be booked for later
const asleep = p => ['food', 'shop'].includes(p.kind) && !TK.openAt(p.hours, TK.cityMinute());
const active = () => Store.orders().filter(o => Store.mine(o) && !TK.closed(o));
const CATS = {
  food: {
    kinds: ['food', 'shop'],
    t: 'Food and groceries',
    d: 'Delivery, pickup or a table',
    bg: '#ffd9d0',
    sc: 'burger',
  },
  auto: {
    kinds: ['auto'],
    t: 'Cars',
    d: 'Garage, tyres, wash, fuel, tow truck',
    bg: '#bfe0ff',
    sc: 'lift',
  },
  leisure: {
    kinds: ['fun'],
    t: 'Leisure',
    d: 'Cinema, bowling, water, sauna, classes and more',
    bg: '#a9e3ef',
    sc: 'boat',
  },
  services: {
    kinds: ['care'],
    t: 'Services',
    d: 'Flowers, parcels, beauty, pets',
    bg: '#ffd6de',
    sc: 'flowers',
  },
  help: {
    kinds: ['home'],
    t: 'Home and repairs',
    d: 'Plumber, electrician, handyman, cleaning',
    bg: '#ffd9a8',
    sc: 'drill',
  },
};
const catOf = k => Object.keys(CATS).find(c => CATS[c].kinds.includes(k)) || 'taxi';
const live = ks =>
  Store.partners()
    .filter(p => ks.includes(p.kind) && !p.blocked)
    .sort((a, b) => !!b.top - !!a.top || !!a.demo - !!b.demo);
const rate = p => {
  const r = Store.reviews(p.id);
  return r.length
    ? markup`
      <b>★ ${(r.reduce((s, x) => s + +x.stars, 0) / r.length).toFixed(1)}</b> <span class="mute">(${r.length})</span>
    `
    : '<span class="mute">New</span>';
};

const shell = (tab, body) => {
  const tabs = [
    ['client', 'home', 'City'],
    ['orders', 'list', 'Orders'],
    ['cart', 'bag', 'Cart'],
    ['profile', 'user', 'Profile'],
  ];
  const badge = k =>
    k === 'cart' && count()
      ? `<span class="dot">${count()}</span>`
      : k === 'orders' && active().length
        ? `<span class="dot">${active().length}</span>`
        : '';
  return markup`
    <header class="top">
      <div class="wrap">
        <button class="logo" data-a="go" data-v="client">
          <svg class="mark" viewBox="0 0 40 40" aria-hidden="true">
            <rect width="40" height="40" rx="11" fill="#ffc81f"/>
            <path d="M9 29V12l11 10 11-10v17" fill="none" stroke="#14213a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
          </svg>
          <span>MULTI</span>
        </button>
        <nav class="nav">
          ${[...tabs, ['taxi', '', 'Taxi']]
            .map(
              ([r, , t]) => markup`
            <button class="${tab === r ? 'on' : ''}" data-a="go" data-v="${r}">${t}${r === 'cart' && count() ? ` (${count()})` : ''}</button>
          `,
            )
            .join('')}
        </nav>
        <span class="grow"></span>
        <button class="round" data-a="lang" aria-label="Change language">${LANGS[LANG]}</button>
        <button class="round" data-a="go" data-v="light" aria-label="Saved offline">${ico('bolt')}</button>
      </div>
    </header>
    ${
      S.offline && UI.route() !== 'light'
        ? markup`
      <div class="wrap">
        <button class="live" data-a="go" data-v="light">${ico('bolt')}
          <span class="grow">
            <b>No internet</b>
            <br>Restaurant phone numbers are saved here</span>
        </button>
      </div>
    `
        : ''
    }
    <main>${body}</main>
    <nav class="tabs" aria-label="Sections">
      ${tabs
        .map(
          ([r, i, t]) => markup`
        <button class="${tab === r ? 'on' : ''}" data-a="go" data-v="${r}">${ico(i)}
          <span>${t}</span>${badge(r)}
        </button>
      `,
        )
        .join('')}
    </nav>
  `;
};

// Install hints differ for iPhone, Android and computers
const installHow = () =>
  S.inapp
    ? 'Open this link in Safari or Chrome: an icon cannot be added from a messenger.'
    : S.os === 'ios'
      ? 'On iPhone: tap Share, then Add to Home Screen, then Add.'
      : S.os === 'android'
        ? 'On Android: open the browser menu with three dots and choose Add to Home screen.'
        : 'On a computer: click the install icon in the address bar of Chrome or Edge. On a phone, open the same link.';
const installBox = () =>
  S.standalone || Store.ls.get('noinst', 0) || (S.os === 'desktop' && !canInstall())
    ? ''
    : markup`
      <div class="inst">
        <img src="icons/client-192.png" width="60" height="60" alt="">
        <div class="grow">
          <b>MULTI on your home screen</b>
          <p class="sm">${installHow()}</p>
        </div>
        ${canInstall() ? '<button class="btn small" data-a="inst">Install</button>' : ''}
        <button class="round" data-a="noinst" aria-label="Hide">${ico('x')}</button>
      </div>
    `;
acts.noinst = () => Store.ls.set('noinst', 1);
const hits = () => {
  const l = live(['food'])
    .filter(p => !p.closed)
    .flatMap(p =>
      (p.items || []).filter(i => i.hit && !i.hidden && Store.photo(i.photo)).map(i => ({ p, i })),
    )
    .slice(0, 10);
  return l.length
    ? markup`
      <section class="sec">
        <h2 style="margin-bottom:14px">Tasty right now</h2>
        <div class="strip" tabindex="0">
          ${l
            .map(
              ({ p, i }) => markup`
            <button class="hit" data-a="dish" data-v="${esc(p.id)}/${esc(i.id)}">
              <img src="${esc(Store.photo(i.photo))}" alt="" loading="lazy">
              <b>${esc(i.name)}</b>
              <span class="row sp">
                <span class="sm mute">${esc(p.name)}</span>
                <span class="price">${money(i.price)}</span>
              </span>
            </button>
          `,
            )
            .join('')}
        </div>
      </section>
    `
    : '';
};
// A dish up close
acts.dish = v =>
  open(() => {
    const [a, b] = v.split('/'),
      p = Store.partner(a),
      i = p.items.find(x => x.id === b);
    return markup`
      <div class="pic dishp">
        ${Store.photo(i.photo) ? `<img src="${esc(Store.photo(i.photo))}" alt="">` : PH.dish(i)}
      </div>
      <h2>${esc(i.name)}</h2>
      <p>${esc(i.desc)}</p>
      <div class="row sp">
        <span class="price">${money(i.price)}</span>
        ${p.closed ? '' : stepper(v, cart.pid === a ? cart.n[b] || 0 : 0)}
      </div>
      ${cart.pid === a && count() ? '<button class="btn hot wide" data-a="go" data-v="cart">Add to cart</button>' : ''}
      <button class="btn lite" data-a="go" data-v="p-${esc(a)}">Full menu</button>
    `;
  });

export {
  asleep,
  live,
  active,
  shell,
  installBox,
  hits,
  favs,
  rate,
  CATS,
  cart,
  catOf,
  count,
  saveCart,
  installHow,
};
