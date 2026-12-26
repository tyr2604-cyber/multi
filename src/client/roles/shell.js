/* Frame, tabs and blocks shared by all work apps. */
import { markup } from '../core/markup.js';
import { canInstall } from '../core/install.js';
import { Store } from '../core/store.js';
import * as TK from '../../shared/rules.js';
import { F, S, ico, inp } from '../core/ui.js';
import { LANG, LANGS } from '../core/i18n.js';

const R = Store.ROLE,
  K = TK.KINDS,
  KS = TK.ROUTE_KINDS[R] || [],
  find = id => Store.orders().find(o => o.id === id),
  me = () => Store.ses && Store.partner(Store.ses.id);
const APP = {
  courier: ['Мульти Курьер', 'scooter', 'parcel'],
  driver: ['Мульти Водитель', 'car', 'taxi'],
  restaurant: ['Мульти Ресторан', 'pot', 'pizza'],
  taxi: ['Мульти Такси', 'car', 'taxi'],
  partner: ['Мульти Партнёр', 'tool', 'lift'],
  admin: ['Мульти Админ', 'gear', 'quest'],
}[R];
const digits = p => String(p || '').replace(/[^+\d]/g, ''),
  day0 = () => new Date().setHours(0, 0, 0, 0);
const pinf = (k, label) =>
  markup`
    <div class="pin">
      ${inp(k, label, { type: 'password', attr: 'inputmode="numeric" maxlength="6" autocomplete="off"' })}
    </div>
  `;

// Frame: tabs at the bottom on a phone, on the left on a tablet or computer
const shell = (title, tabs, body, right = '') => {
  if (!tabs.length)
    right = `<button class="btn lite small" data-a="lang" aria-label="Сменить язык">${LANGS[LANG]}</button>`;
  const t = S.tab || tabs[0]?.[0];
  return markup`
    <div class="wk ${tabs.length ? '' : 'solo'}">
      <header class="top">
        <div class="wrap">
          <h3 class="grow">${title}</h3>${right}
        </div>
      </header>
      <main class="wrap">${body}</main>
      ${
        tabs.length
          ? markup`
        <nav class="wtabs" aria-label="Разделы">
          ${tabs
            .map(
              ([k, i, n, c]) => markup`
            <button class="${t === k ? 'on' : ''}" ${t === k ? 'aria-current="page"' : ''} data-a="tab" data-v="${k}">${ico(i)}
              <span>${n}</span>${c ? `<b class="dot">${c}</b>` : ''}
            </button>
          `,
            )
            .join('')}
        </nav>
      `
          : ''
      }
    </div>
  `;
};
const kpi = l =>
  `<div class="kpi">${l.map(([v, t]) => `<div><b>${v}</b><span>${t}</span></div>`).join('')}</div>`;

// Adding to the home screen
const install = () =>
  S.standalone
    ? ''
    : markup`
      <div class="box">
        <h3>Поставьте иконку на экран</h3>
        ${
          canInstall()
            ? '<button class="btn lite" data-a="inst">Установить приложение</button>'
            : markup`
          <p class="mute">
            ${S.inapp ? 'Откройте эту ссылку в Safari или Chrome: из мессенджера добавить иконку нельзя.' : S.os === 'ios' ? 'На iPhone: нажмите «Поделиться», затем «На экран Домой» и «Добавить».' : S.os === 'android' ? 'На Android: откройте меню браузера из трёх точек и выберите «Добавить на главный экран».' : 'На компьютере: нажмите значок установки в адресной строке Chrome или Edge. На телефоне откройте эту же ссылку.'}
          </p>
        `
        }
      </div>
    `;
const pinBox = () =>
  markup`
    <div class="box">
      <h3>Сменить PIN</h3>${pinf('npin', 'Новый PIN, 6 цифр')}
      <button class="btn lite" data-a="mypin">Сменить</button>
    </div>
  `;
const notif = () =>
  Store.pushIs()
    ? ''
    : markup`
      <div class="box">
        <h3>Уведомления</h3>
        <p class="mute">Приходят, даже когда приложение закрыто.</p>
        <button class="btn lite" data-a="push">${ico('bell')}
          <span>Включить</span>
        </button>
      </div>
    `;
const PK = [
    'name',
    'phone',
    'addr',
    'hours',
    'about',
    'fee',
    'freeFrom',
    'min',
    'eta',
    'pay',
    'base',
    'km',
    'wait',
    'tag',
    'car',
    'color',
    'plate',
    'move',
    'rate',
    'tables',
  ],
  NUM = ['fee', 'freeFrom', 'min', 'base', 'km', 'wait', 'tables'];
const fill = p => {
  if (F._p !== p.id) {
    PK.forEach(k => (F['p_' + k] = p[k] ?? ''));
    F.p_light = (p.light || []).map(x => x.join(' - ')).join('\n');
    F._p = p.id;
  }
};

export { KS, shell, APP, R, install, pinf, me, digits, day0, kpi, fill, notif, pinBox, find, PK, NUM, K };
