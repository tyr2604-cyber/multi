import { markup } from '../core/markup.js';
import * as UI from '../core/ui.js';
import { F, acts, area, empty, esc, go, ico, money, need, pic, tel, toast, views } from '../core/ui.js';
import { Store } from '../core/store.js';
import { cart, saveCart, shell } from './shell.js';
import * as TK from '../../shared/rules.js';
import * as Maps from '../core/map.js';

// Orders and tracking
views.orders = () => {
  const l = Store.orders().filter(Store.mine);
  return shell(
    'orders',
    markup`
      <div class="wrap">
        <section class="sec">
          <h1 style="margin-bottom:18px">My orders</h1>
          ${
            l.length
              ? markup`
            <div class="list">
              ${l
                .map(
                  o => markup`
                <button class="ord" style="text-align:left" data-a="go" data-v="o-${esc(o.id)}">
                  <span class="row sp">
                    <b>${esc(o.pname)}</b>${UI.tag(o)}
                  </span>
                  <span class="row sp mute sm">
                    <span>No. ${esc(o.num)}, ${UI.when(o.ts)}</span>
                    <b>${money(o.total)}</b>
                  </span>
                </button>
              `,
                )
                .join('')}
            </div>
          `
              : empty(
                  'taxi',
                  'No orders yet',
                  'You will see where your courier is and when your taxi arrives.',
                  '<button class="btn" data-a="go" data-v="client">Choose a service</button>',
                )
          }
        </section>
      </div>
    `,
  );
};
views.order = r => {
  const o = Store.orders().find(x => x.id === r.slice(2) && Store.mine(x));
  if (!o)
    return shell(
      'orders',
      markup`
        <div class="wrap">
          ${empty('quest', 'Order not found', 'It is visible only on the device it was placed from.', '<button class="btn" data-a="go" data-v="orders">My orders</button>')}
        </div>
      `,
    );
  const p = Store.partner(o.pid) || {},
    move = o.mode === 'ride' || o.mode === 'delivery';
  const cur = o.courier && Store.partner(o.courier),
    pos = !TK.closed(o) && o.courier && Store.D.pos[o.courier],
    fresh = pos && Date.now() - pos.t < 3e5,
    left = o.eta && !TK.closed(o) ? Math.max(1, Math.round((o.eta - Date.now()) / 6e4)) : 0;
  return shell(
    'orders',
    markup`
      <div class="wrap">
        <div class="cols">
          <div class="stack-v">
            <button class="back" data-a="go" data-v="orders">${ico('back')}
              <span>My orders</span>
            </button>
            <h1>${TK.STATUS[o.status]}</h1>
            <p class="mute">
              <span>${esc(o.pname)}</span>, <span>order</span> No. ${esc(o.num)}
            </p>
            ${o.demo ? '<p class="warn">Test order: this business is only an example.</p>' : ''}${
              left && ['cooking', 'accepted'].includes(o.status)
                ? `<p class="eta"><span>Ready in about</span> <b>${left} <span>min</span></b></p>`
                : ''
            }${
              move
                ? Maps.box(
                    o.id,
                    [
                      ...(o.mode === 'ride'
                        ? [
                            { ...o.ride.from, i: 'a' },
                            { ...o.ride.to, i: 'b' },
                          ]
                        : [o.from && { ...o.from, i: 'home' }, o.to && { ...o.to, i: 'b' }]),
                      fresh && { lat: pos.lat, lng: pos.lng, i: o.mode === 'ride' ? 'car' : 'bike' },
                    ],
                    { route: 1 },
                  ) +
                  (fresh
                    ? markup`
              <p class="sm mute">
                <span>${o.mode === 'ride' ? 'Car' : 'Courier'} on the map, updated at</span> ${UI.time(pos.t)}
              </p>
            `
                    : '')
                : `<div style="height:240px;border-radius:22px;overflow:hidden">${pic(p, '')}</div>`
            }
            <div class="box">${UI.steps(o)}</div>
          </div>
          <div class="stack-v">
            ${
              o.status === 'done'
                ? o.review
                  ? `<div class="box"><h3>Thank you for your review</h3><p>${'★'.repeat(+o.review.stars)} ${esc(o.review.text)}</p></div>`
                  : markup`
              <div class="box">
                <h3>How did it go?</h3>
                <div class="stars">
                  ${[1, 2, 3, 4, 5]
                    .map(
                      n => markup`
                    <button class="${(F.stars || 0) >= n ? 'on' : ''}" data-a="star" data-v="${n}" aria-label="Rating ${n}">★</button>
                  `,
                    )
                    .join('')}
                </div>${area('rev', 'Review', 'What you liked, what to improve')}
                <button class="btn" data-a="review" data-v="${esc(o.id)}">Leave a review</button>
              </div>
            `
                : ''
            }
            <div class="box">
              ${
                cur
                  ? markup`
                <div class="line">
                  <span>${o.mode === 'ride' ? 'Driver' : 'Courier'}</span>
                  <b>${esc(cur.name)}</b>
                </div>
                ${cur.car ? `<div class="line"><span>${esc(cur.color)} ${esc(cur.car)}</span><b class="plate">${esc(cur.plate)}</b></div>` : ''}
              `
                  : ''
              }
              <div class="row sp">
                <span>Phone</span>
                ${tel(cur?.phone || p.phone) || '<span class="mute">Phone number coming soon</span>'}
              </div>
              ${
                !TK.closed(o) && !Store.pushIs()
                  ? `<button class="btn lite" data-a="push">${ico('bell')}<span>Notify me about the order</span></button>`
                  : ''
              }${
                o.date
                  ? markup`
                <div class="line">
                  <span>When</span>
                  <b>${esc(o.date.split('-').reverse().join('.'))}, ${esc(o.time)}</b>
                </div>
              `
                  : ''
              }${
                o.table
                  ? `<div class="line"><span>Table</span><b>${+o.table}, <span>guests</span> ${+o.guests}</b></div>`
                  : ''
              }${
                o.pay === 'transfer' && !o.paid && !TK.closed(o)
                  ? markup`
                <p>
                  ${p.pay ? `<span>Transfer details:</span> <b>${esc(p.pay)}</b>` : 'The partner will share transfer details after confirming.'}
                </p>
              `
                  : ''
              }${
                o.status === 'new' || (o.mode === 'ride' && o.status === 'accepted')
                  ? `<button class="btn lite" data-a="cancel" data-v="${esc(o.id)}">Cancel order</button>`
                  : ''
              }${TK.closed(o) && (o.items || []).length && ['food', 'shop'].includes(o.kind) ? `<button class="btn" data-a="again" data-v="${esc(o.id)}">Order again</button>` : ''}
            </div>
            <div>${UI.receipt(o)}</div>
          </div>
        </div>
      </div>
    `,
  );
};
acts.push = async () => {
  await Store.pushOn();
  toast('Done, we will notify you even when the app is closed');
};
acts.star = n => {
  F.stars = +n;
};
acts.review = async id => {
  need(F.stars, 'Give a rating from 1 to 5');
  await Store.write('orders', id, { review: { stars: F.stars, text: (F.rev || '').slice(0, 500) } });
  F.stars = 0;
  F.rev = '';
  toast('Review published');
};
acts.cancel = async id => {
  await Store.write('orders', id, { status: 'cancelled' });
  toast('Order cancelled');
};
acts.again = id => {
  const o = Store.orders().find(x => x.id === id);
  cart.pid = o.pid;
  cart.n = Object.fromEntries(o.items.map(i => [i.id, i.n]));
  saveCart();
  go('cart');
};
