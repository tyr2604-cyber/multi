import { markup } from '../core/markup.js';
import { Store } from '../core/store.js';
import * as UI from '../core/ui.js';
import { F, acts, area, empty, esc, go, ico, inp, money, need, seg, sel, toast, views } from '../core/ui.js';
import * as TK from '../../shared/rules.js';
import * as Maps from '../core/map.js';
import { cart, saveCart, shell } from './shell.js';
import { lines, stepper, sum } from './partner.js';

// Cart, delivery and table booking
const hall = p => {
  const b = Store.busy(p.id, F.date, F.time);
  if (b.includes(+F.table)) F.table = '';
  return markup`
    <svg class="hall" viewBox="0 0 400 236" role="group" aria-label="Floor plan">
      <rect x="8" y="8" width="384" height="220" rx="14" fill="none" stroke="#c98242" stroke-width="5"/>
      <rect x="150" y="4" width="100" height="10" fill="#8fd3f5"/>
      <rect x="26" y="206" width="70" height="26" rx="5" fill="#ff4a3d"/>
      <text x="61" y="224" style="font-size:11px">Sign in</text>
      ${Array.from({ length: Math.min(8, p.tables) }, (_, i) => {
        const x = 62 + (i % 4) * 92,
          y = 66 + (i > 3 ? 98 : 0),
          big = i % 4 === 3,
          off = b.includes(i + 1);
        const ch = big
          ? [
              [-26, -32],
              [2, -32],
              [-26, 22],
              [2, 22],
            ]
          : [
              [-12, -34],
              [-12, 24],
            ];
        return markup`
        <g class="${off ? 'busy' : +F.table === i + 1 ? 'on' : ''}" ${off ? '' : `data-a="seat" data-v="${i + 1}" tabindex="0" role="button"`} aria-label="Table ${i + 1}">
          <rect x="${x - 42}" y="${y - 44}" width="84" height="88" fill="transparent"/>
          ${ch
            .map(([a, c]) => `<rect class="ch" x="${x + a}" y="${y + c}" width="24" height="11" rx="4"/>`)
            .join(
              '',
            )}${big ? `<rect class="tb" x="${x - 34}" y="${y - 20}" width="68" height="41" rx="9"/>` : `<circle class="tb" cx="${x}" cy="${y}" r="23"/>`}
          <text x="${x}" y="${y + 6}">${i + 1}</text>
        </g>
      `;
      }).join('')}
    </svg>
    <p class="sm mute">Grey tables are taken at this time. Tables 4 and 8 seat four, the rest seat two.</p>
  `;
};
const pays = () =>
  markup`
    <div class="stack-v" style="gap:8px">
      <b>Payment</b>
      ${Object.entries(TK.PAY)
        .map(
          ([k, t]) =>
            markup`
        <button class="opt ${F.pay === k ? 'on' : ''}" data-a="set" data-v="pay:${k}">
          <span class="rd"></span>
          <span>${t}</span>
        </button>
      `,
        )
        .join('')}
    </div>
  `;
// Address: the point helps the courier, the flat and entrance are typed separately
const addrBox = t =>
  markup`
    <div class="stack-v" style="gap:8px">
      <b>${t}</b>
      <button class="opt" data-a="where">
        <span class="pinc">${ico('pin')}</span>
        <span class="grow">
          ${F.pt ? `<b>${esc(F.pt.text)}</b><br><span class="sm mute">Tap to change</span>` : '<b>Choose on the map</b>'}
        </span>
      </button>
      ${inp('addr', 'Street, building, entrance, flat', { attr: 'autocomplete="street-address"' })}
    </div>
  `;
F.pt = Store.ls.get('pt', null);
acts.where = () =>
  Maps.choose('Your address', F.pt, p => {
    F.pt = p;
    Store.ls.set('pt', p);
    if (!F.addr?.trim() || F.addr === F._auto) F.addr = F._auto = p.text;
  });
const who = () =>
  markup`
    <div class="two one">${inp('name', 'Your name', {
      attr: 'autocomplete="name"',
    })}${inp('phone', 'Phone', { type: 'tel', attr: 'autocomplete="tel" inputmode="tel"', ph: '+49' })}
    </div>
  `;
views.cart = () => {
  const p = Store.partner(cart.pid),
    l = lines();
  if (!p || (!l.length && F.mode !== 'table'))
    return shell(
      'cart',
      markup`
        <div class="wrap">
          ${empty('shop', 'Your cart is empty', 'Add dishes or groceries and they will appear here.', '<button class="btn" data-a="go" data-v="food">Choose food</button>')}
        </div>
      `,
    );
  if (!p.tables && F.mode === 'table') F.mode = 'delivery';
  const s = sum(),
    fee = F.mode === 'delivery' ? TK.fee(p, s) : 0,
    less = F.mode === 'delivery' && s < p.min;
  return shell(
    'cart',
    markup`
      <div class="wrap">
        <div class="cols">
          <div class="stack-v">
            <button class="back" data-a="go" data-v="p-${esc(p.id)}">${ico('back')}
              <span>${esc(p.name)}</span>
            </button>
            <h1>${F.mode === 'table' ? 'Table' : 'Your order'}</h1>
            ${seg('mode', [['delivery', 'Delivery'], ['pickup', 'Pickup'], ...(p.tables ? [['table', 'In the hall']] : [])])}
            ${
              F.mode === 'table'
                ? markup`
              <div class="two">
                ${inp('date', 'Day', { type: 'date', attr: `min="${UI.today()}"` })}${inp('time', 'Time', { type: 'time', attr: 'step="1800"' })}
              </div>
              ${sel(
                'guests',
                'Guests',
                [1, 2, 3, 4].map(n => [n, n]),
              )}${hall(p)}
            `
                : ''
            }
            <div class="box">
              ${
                l.length
                  ? l
                      .map(
                        i => markup`
                <div class="line" data-k="${esc(i.id)}">
                  <div>
                    <b>${esc(i.name)}</b>
                    <br>
                    <span class="mute">${money(i.price * i.n)}</span>
                  </div>${stepper(p.id + '/' + i.id, i.n)}
                </div>
              `,
                      )
                      .join('')
                  : '<p>You can order food now and it will be served when you arrive.</p>'
              }${F.mode === 'table' ? `<button class="btn lite" data-a="go" data-v="p-${esc(p.id)}">Add dishes to the table</button>` : ''}
            </div>
          </div>
          <div class="box stick">${who()}${
            F.mode === 'delivery' ? addrBox('Deliver to') : ''
          }${area('note', 'Comment', 'For example, call 5 minutes before')}${s + fee ? pays() : ''}
            <div class="line">
              <span>Dishes</span>${money(s)}
            </div>
            ${fee ? `<div class="line"><span>Delivery</span>${money(fee)}</div>` : ''}
            <div class="line">
              <b>Total</b>
              <b class="price">${money(s + fee)}</b>
            </div>
            ${less ? `<p class="bad"><span>Missing to reach the minimum order</span> ${money(p.min - s)}</p>` : ''}
            <button class="btn hot wide" data-a="order" ${less ? 'disabled' : ''}>${F.mode === 'table' ? 'Book' : 'Order'}</button>
          </div>
        </div>
      </div>
    `,
  );
};
const me = () => {
  need(F.name?.trim(), 'Tell us your name', 'name');
  need(String(F.phone || '').replace(/\D/g, '').length >= 9, 'Check the phone number', 'phone');
  return {
    name: F.name.trim().slice(0, 60),
    phone: F.phone.trim().slice(0, 24),
    pay: F.pay,
    note: (F.note || '').slice(0, 300),
  };
};
const future = () =>
  need(
    new Date(`${F.date}T${F.time}`) > Date.now() - 6e5,
    'This time has already passed, choose another',
    'time',
  );
const sent = id => {
  F.note = '';
  go('o-' + id);
  toast('Order sent. Waiting for confirmation.');
};
acts.order = async () => {
  const o = {
    pid: cart.pid,
    mode: F.mode,
    items: lines().map(({ id, name, price, n }) => ({ id, name, price, n })),
    ...me(),
  };
  if (F.mode === 'delivery') {
    need(F.addr?.trim(), 'Enter the street and building', 'addr');
    Object.assign(o, { to: F.pt, addr: F.addr.trim().slice(0, 120) });
  }
  if (F.mode === 'table') {
    future();
    need(F.table, 'Choose a table on the floor plan');
    Object.assign(o, { date: F.date, time: F.time, guests: +F.guests, table: +F.table });
  }
  const id = await Store.create(o);
  cart.n = {};
  cart.pid = '';
  F.table = '';
  F.mode = 'delivery';
  saveCart();
  sent(id);
};

export { addrBox, who, pays, me, future, sent };
