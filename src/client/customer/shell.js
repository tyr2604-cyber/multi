/* Frame, tabs and state shared by the customer screens. */
import { markup } from '../core/markup.js';
import { canInstall } from '../core/install.js';
import { Store } from '../core/store.js';
import { lines, stepper } from './partner.js';
import * as TK from '../../shared/rules.js';
import * as PH from '../core/photos.js';
import * as SC from '../core/vehicles.js';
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
    t: 'Еда и продукты',
    d: 'Доставка, самовывоз или стол в зале',
    bg: '#ffd9d0',
    sc: 'burger',
  },
  auto: {
    kinds: ['auto'],
    t: 'Авто',
    d: 'СТО, шины, мойка, топливо, эвакуатор',
    bg: '#bfe0ff',
    sc: 'lift',
  },
  leisure: {
    kinds: ['fun'],
    t: 'Отдых',
    d: 'Кино, боулинг, вода, баня, мастер-классы и не только',
    bg: '#a9e3ef',
    sc: 'boat',
  },
  services: {
    kinds: ['care'],
    t: 'Услуги',
    d: 'Цветы, посылки, красота, питомцы',
    bg: '#ffd6de',
    sc: 'flowers',
  },
  help: {
    kinds: ['home'],
    t: 'Дом и ремонт',
    d: 'Сантехник, электрик, мастер, уборка',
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
    : '<span class="mute">Новый</span>';
};

const shell = (tab, body) => {
  const tabs = [
    ['client', 'home', 'Город'],
    ['orders', 'list', 'Заказы'],
    ['cart', 'bag', 'Корзина'],
    ['profile', 'user', 'Профиль'],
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
          <i>
            <svg viewBox="-62 -68 134 82">${SC.car('#ff4a3d')}</svg>
          </i>
          <span>Мульти</span>
        </button>
        <nav class="nav">
          ${[...tabs, ['taxi', '', 'Такси']]
            .map(
              ([r, , t]) => markup`
            <button class="${tab === r ? 'on' : ''}" data-a="go" data-v="${r}">${t}${r === 'cart' && count() ? ` (${count()})` : ''}</button>
          `,
            )
            .join('')}
        </nav>
        <span class="grow"></span>
        <button class="round" data-a="lang" aria-label="Сменить язык">${LANGS[LANG]}</button>
        <button class="round" data-a="go" data-v="light" aria-label="Нет света">${ico('bolt')}</button>
      </div>
    </header>
    ${
      S.offline && UI.route() !== 'light'
        ? markup`
      <div class="wrap">
        <button class="live" data-a="go" data-v="light">${ico('bolt')}
          <span class="grow">
            <b>Нет интернета</b>
            <br>Телефоны ресторанов сохранены здесь</span>
        </button>
      </div>
    `
        : ''
    }
    <main>${body}</main>
    <nav class="tabs" aria-label="Разделы">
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
    ? 'Откройте эту ссылку в Safari или Chrome: из мессенджера добавить иконку нельзя.'
    : S.os === 'ios'
      ? 'На iPhone: нажмите «Поделиться», затем «На экран Домой» и «Добавить».'
      : S.os === 'android'
        ? 'На Android: откройте меню браузера из трёх точек и выберите «Добавить на главный экран».'
        : 'На компьютере: нажмите значок установки в адресной строке Chrome или Edge. На телефоне откройте эту же ссылку.';
const installBox = () =>
  S.standalone || Store.ls.get('noinst', 0) || (S.os === 'desktop' && !canInstall())
    ? ''
    : markup`
      <div class="inst">
        <svg viewBox="-90 -110 180 180" width="60" aria-hidden="true">
          <rect x="-90" y="-110" width="180" height="180" rx="40" fill="#ffcf1a"/>
          <g transform="translate(-2 4) scale(1.05)">${SC.car('#ff4a3d')}</g>
        </svg>
        <div class="grow">
          <b>Мульти на экране телефона</b>
          <p class="sm">${installHow()}</p>
        </div>
        ${canInstall() ? '<button class="btn small" data-a="inst">Установить</button>' : ''}
        <button class="round" data-a="noinst" aria-label="Скрыть">${ico('x')}</button>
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
        <h2 style="margin-bottom:14px">Аппетитно прямо сейчас</h2>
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
      ${cart.pid === a && count() ? '<button class="btn hot wide" data-a="go" data-v="cart">В корзину</button>' : ''}
      <button class="btn lite" data-a="go" data-v="p-${esc(a)}">Всё меню</button>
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
