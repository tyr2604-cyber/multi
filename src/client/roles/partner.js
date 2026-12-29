import { markup } from '../core/markup.js';
import * as UI from '../core/ui.js';
import { F, S, area, art, empty, esc, ico, inp, money, pic, tel } from '../core/ui.js';
import { R, day0, digits, fill, install, notif, pinBox, shell } from './shell.js';
import * as TK from '../../shared/rules.js';
import { Store } from '../core/store.js';
import * as Maps from '../core/map.js';
import { LANG, LANGS } from '../core/i18n.js';
import { moneyTab } from './money.js';

// Restaurant: kitchen board
const waitT = o => {
  const m = Math.floor((Date.now() - o.log.at(-1).t) / 6e4);
  return `<span class="tm ${m >= (o.status === 'new' ? 5 : 40) ? 'late' : ''}">${m} <span>min</span></span>`;
};
const contact = o =>
  markup`${
    o.date
      ? markup`
      <p>
        <b>${esc(o.date.split('-').reverse().slice(0, 2).join('.'))}, ${esc(o.time)}</b>
        ${o.table ? `, <span>table</span> ${+o.table}, <span>guests</span> ${+o.guests}` : ''}
      </p>
    `
      : ''
  }${o.addr ? `<p>${esc(o.addr)}</p>` : ''}${o.note ? `<p class="note">${esc(o.note)}</p>` : ''}
    <p>${esc(o.name)}, <a href="tel:${esc(digits(o.phone))}">${esc(o.phone)}</a></p>
  `;
const ticketCard = (o, admin) => {
  const m = TK.closed(o) ? null : TK.mover(o),
    id = esc(o.id),
    food = ['delivery', 'pickup'].includes(o.mode),
    cur = o.courier && Store.partner(o.courier),
    can = m && (admin || m.by === 'partner'),
    due = m?.next === 'done' && !o.paid && o.total;
  const main =
    o.status === 'new' && food
      ? markup`
        <div>
          <b class="sm">Accept, ready in</b>
          <div class="etas">
            ${[20, 30, 45, 60].map(n => `<button class="btn hot" data-a="accept" data-v="${id}/${n}">${n} <span>min</span></button>`).join('')}
          </div>
        </div>
      `
      : can
        ? markup`
          <button class="btn go" data-a="${due ? 'paydone' : 'next'}" data-v="${id}">
            ${due ? `<span><span>Received</span> ${money(o.total)}, <span>finish</span></span>` : m.next === 'done' && o.mode === 'pickup' ? 'Hand over' : TK.NEXT[m.next]}
          </button>
        `
        : m && o.mode === 'delivery'
          ? markup`
            <p class="wait">
              ${cur ? `${esc(cur.name)} <a href="tel:${esc(digits(cur.phone))}">${esc(cur.phone)}</a>` : 'Looking for a courier'}
            </p>
            ${!cur && !admin ? `<button class="link" data-a="self" data-v="${id}">We deliver ourselves</button>` : ''}
          `
          : m
            ? `<p class="wait">${o.mode === 'ride' ? (cur ? esc(cur.name) : 'Looking for a driver') : ''}</p>`
            : '';
  return markup`
    <article class="ord ${o.status === 'new' ? 'fresh' : ''}" data-k="${id}">
      <div class="row sp">
        <h3>No. ${esc(o.num)} <span class="tag">${TK.MODE[o.mode]}</span>${
          o.demo ? ' <span class="tag">Example</span>' : ''
        }
        </h3>${TK.closed(o) ? UI.tag(o) : waitT(o)}
      </div>${admin ? `<b>${esc(o.pname)}</b> ${UI.tag(o)}` : ''}${o.fresh && o.status === 'new' ? '<p class="note">New customer, call first</p>' : ''}
        ${UI.items(o)}${contact(o)}
      <div class="row sp">
        <span class="${o.paid ? 'ok' : 'bad'}">
          <b>
            ${!o.total ? 'No pre-order' : o.paid ? 'Paid' : 'Not paid'}
          </b>
        </span>
        <b class="price">${money(o.total)}</b>
      </div>${main}
      <div class="row">
        ${
          !TK.closed(o)
            ? markup`
          <button class="btn lite small" data-a="deny" data-v="${id}">${o.status === 'new' ? 'Decline' : 'Cancel'}</button>
        `
            : ''
        }${
          o.paid || !o.total || TK.closed(o) || due
            ? ''
            : `<button class="btn lite small" data-a="paid" data-v="${id}">Payment received</button>`
        }${o.mode === 'ride' ? '' : `<button class="btn lite small" data-a="chek" data-v="${id}">Receipt</button>`}
      </div>
    </article>
  `;
};
const board = p => {
  const l = Store.orders()
      .filter(o => o.pid === p.id && o.mode !== 'table' && !TK.closed(o))
      .sort((a, b) => a.ts - b.ts),
    C = [
      ['New', o => o.status === 'new'],
      ['Cooking', o => o.status === 'cooking'],
      ['Ready and on the way', o => ['ready', 'onway'].includes(o.status)],
    ];
  const old = Store.orders().filter(o => o.pid === p.id && TK.closed(o) && o.ts > day0());
  return `${ready(p)}${
    l.length
      ? markup`
        <div class="board">
          ${C.map(([t, f]) => {
            const x = l.filter(f);
            return `<section><h2>${t} <span class="mute">${x.length}</span></h2>${x.map(o => ticketCard(o)).join('')}</section>`;
          }).join('')}
        </div>
      `
      : empty(
          p.scene,
          p.closed ? 'You are closed' : 'Waiting for the first order',
          p.closed ? 'Open up and customers can order.' : 'It will appear here by itself, with a sound.',
          p.closed ? `<button class="btn hot" data-a="shop" data-v="${esc(p.id)}">Open</button>` : '',
        )
  }${
    old.length
      ? markup`
    <details>
      <summary>Finished today (${old.length})</summary>
      <div class="cards wide">${old.map(o => ticketCard(o)).join('')}</div>
    </details>
  `
      : ''
  }`;
};
// What is left to do before the first order
const ready = p => {
  const l = [
    [(p.items || []).length || p.kind === 'taxi', 'Add a menu or services', 'items'],
    [
      p.loc || ['call'].includes(p.mode) || p.kind === 'taxi',
      'Mark yourself on the map so the courier finds the way',
      'me',
    ],
    [p.hours || p.kind === 'taxi', 'Enter opening hours', 'me'],
    [!p.closed, 'Open for orders', 'me'],
  ].filter(x => !x[0]);
  return l.length
    ? markup`
      <div class="todo">
        <b>Left before the first order</b>
        ${l.map(([, t, v]) => `<button data-a="tab" data-v="${v}">${ico('check')}<span>${t}</span></button>`).join('')}
      </div>
    `
    : '';
};
const tablesTab = p => {
  const l = Store.orders()
      .filter(o => o.pid === p.id && o.mode === 'table' && !TK.closed(o))
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)),
    days = [...new Set(l.map(o => o.date))];
  return l.length
    ? days
        .map(
          d =>
            markup`
              <h2 class="sh">
                ${d === UI.today() ? 'Today' : esc(d.split('-').reverse().join('.'))}
              </h2>
              <div class="cards wide">
                ${l
                  .filter(o => o.date === d)
                  .map(o => ticketCard(o))
                  .join('')}
              </div>
            `,
        )
        .join('')
    : empty(
        'borsch',
        'No reservations',
        'Guests choose a table in the app and the reservation appears here.',
      );
};
const jobsTab = p => {
  const l = Store.orders()
    .filter(o => o.pid === p.id)
    .sort(
      (a, b) =>
        TK.closed(a) - TK.closed(b) ||
        (a.status === 'new' ? 0 : 1) - (b.status === 'new' ? 0 : 1) ||
        b.ts - a.ts,
    );
  return (
    ready(p) +
    (l.length
      ? markup`
        <div class="cards wide">
          ${l
            .slice(0, 60)
            .map(o => ticketCard(o))
            .join('')}
        </div>
      `
      : empty(p.scene, 'No orders yet', 'A new order will appear here by itself, with a sound.'))
  );
};
const WORD = { food: 'Menu', shop: 'Goods' };
const itemsTab = p => {
  const q = (F.iq || '').trim().toLowerCase(),
    l = (p.items || []).filter(i => !q || (i.name + i.cat).toLowerCase().includes(q)),
    cats = [...new Set(l.map(i => i.cat || ''))];
  return markup`
    <div class="row sp" style="margin:14px 0">
      <h2>${WORD[p.kind] || 'Services'}</h2>
      <button class="btn hot" data-a="edit" data-v="${esc(p.id)}/">${ico('plus')}
        <span>Add</span>
      </button>
    </div>
    ${
      (p.items || []).length > 8
        ? markup`
      <div class="find" style="margin:0 0 14px;box-shadow:none;border:1.5px solid var(--line)">${ico('find')}
        <input id="f-iq" data-f="iq" data-live value="${esc(F.iq)}" placeholder="Find a dish" aria-label="Search" type="search">
      </div>
    `
        : ''
    }${
      cats
        .map(
          c =>
            markup`${c ? `<h3 class="cath">${esc(c)}</h3>` : ''}
      <div class="menu">
        ${l
          .filter(i => (i.cat || '') === c)
          .map(
            i =>
              markup`
          <div class="it ${i.hidden ? 'off' : ''}" data-k="${esc(i.id)}">
            ${i.art || i.photo ? art(i) : `<div class="art">${pic(p, 'pic0')}</div>`}
            <div>
              <button class="nm" data-a="edit" data-v="${esc(p.id)}/${esc(i.id)}">
                <b>${esc(i.name)}</b>
              </button>
              <div class="row sp">
                <span class="price">${money(i.price)}</span>
                <button class="sw small ${i.hidden ? '' : 'on'}" role="switch" aria-checked="${!i.hidden}" data-a="hide" data-v="${esc(p.id)}/${esc(i.id)}">
                  <i></i>
                  <span>${i.hidden ? 'No' : 'In stock'}</span>
                </button>
              </div>
            </div>
          </div>
        `,
          )
          .join('')}
      </div>
    `,
        )
        .join('') ||
      '<p class="mute">Add your first item: name, price and photo. Customers will see it right away.</p>'
    }
  `;
};
const firm = (p, admin) => {
  fill(p);
  const eat = ['food', 'shop'].includes(p.kind),
    id = esc(p.id);
  return markup`
    <div class="cols">
      <div class="box">
        <h2>Details</h2>
        <div class="cov">${pic(p, 'pic0')}</div>
        <label class="f">
          <span>Cover photo</span>
          <input type="file" accept="image/*" data-file="cover" data-id="${id}" id="f-cover">
        </label>${inp('p_name', 'Name')}${
          admin
            ? inp('p_phone', 'Phone for sign-in and customers', { type: 'tel' })
            : `<div class="line"><span>Phone</span><b>${esc(p.phone)}</b></div>`
        }${p.kind === 'taxi' ? '' : inp('p_tag', 'What you do') + inp('p_addr', 'Address') + inp('p_hours', 'Opening hours', { ph: '10:00–22:00' })}${area(
          'p_about',
          'About you',
        )}${
          eat
            ? markup`
          <div class="two">${inp('p_fee', 'Delivery, €', { type: 'number' })}${inp('p_min', 'Minimum order, €', { type: 'number' })}</div>
          <div class="two">
            ${inp('p_freeFrom', 'Free delivery from, €', { type: 'number' })}${inp('p_eta', 'Delivery time')}
          </div>
        `
            : ''
        }${
          p.kind === 'food'
            ? inp('p_tables', 'Tables in the hall, up to 8', { type: 'number', attr: 'min="0" max="8"' })
            : ''
        }${inp('p_pay', 'Transfer details', { ph: 'Shown to the customer after ordering' })}
        <button class="btn hot" data-a="save-p" data-v="${id}">Save</button>
      </div>
      <div class="stack-v">
        <div class="box">
          <h3>Accepting orders</h3>
          <button class="sw ${p.closed ? '' : 'on'}" role="switch" aria-checked="${!p.closed}" data-a="shop" data-v="${id}">
            <i></i>
            <span>${p.closed ? 'Closed' : 'Open now'}</span>
          </button>
        </div>
        ${
          p.kind === 'taxi'
            ? ''
            : markup`
          <div class="box">
            <h3>On the map</h3>
            ${p.loc ? Maps.box('loc' + p.id, [{ ...p.loc, i: 'home' }]) : '<p class="mute">Without a point the courier and the customer will not know where to go.</p>'}
            <button class="btn lite" data-a="loc" data-v="${id}">${ico('pin')}
              <span>${p.loc ? 'Move' : 'Set location'}</span>
            </button>
          </div>
        `
        }${
          p.kind === 'food'
            ? markup`
          <div class="box">
            <h3>Offline menu</h3>${area('p_light', 'One dish per line', 'Soup - 6.50')}
            <button class="btn lite" data-a="light-save" data-v="${id}">Save</button>
          </div>
        `
            : ''
        }${
          admin
            ? ''
            : install() +
              notif() +
              pinBox() +
              markup`
          <button class="btn lite" data-a="lang">
            <span>Language</span>: ${LANGS[LANG]}
          </button>
          <button class="btn lite" data-a="out">Sign out</button>
        `
        }
      </div>
    </div>
  `;
};
const tariff = p => {
  fill(p);
  return markup`
    <div class="cols">
      <div class="box">
        <h2>Rates</h2>
        <div class="two">${inp('p_base', 'Base fare, €', {
          type: 'number',
        })}${inp('p_km', 'Per kilometre, €', { type: 'number', attr: 'step="0.5"' })}
        </div>${inp('p_wait', 'Arrival, minutes', { type: 'number' })}
        <button class="btn hot" data-a="save-p" data-v="${esc(p.id)}">Save</button>
      </div>
      <div class="box">
        <h3>What the customer sees</h3>
        ${[2, 5, 10].map(n => `<div class="line"><span>${n} km</span><b>${money(TK.ridePrice(p, n, 'eco'))}</b></div>`).join('')}
      </div>
    </div>
  `;
};
const team = p => {
  const l = Store.partners().filter(x => x.kind === 'driver' && x.co === p.id);
  return l.length
    ? markup`
      <div class="cards wide" style="margin-top:14px">
        ${l
          .map(
            d => markup`
          <div class="box">
            <div class="row sp">
              <b>${esc(d.name)}</b>
              <span class="tag ${d.online ? 'done' : ''}">${d.online ? 'Online' : 'Offline'}</span>
            </div>
            <p>${esc(d.color)} ${esc(d.car)} <b class="plate">${esc(d.plate)}</b></p>${tel(d.phone)}
          </div>
        `,
          )
          .join('')}
      </div>
    `
    : empty(
        'taxi',
        'No drivers yet',
        'A driver picks your company in the application and appears here once approved.',
      );
};
const cabinet = p => {
  const os = Store.orders().filter(o => o.pid === p.id),
    n = f => os.filter(o => o.status === 'new' && f(o)).length,
    eat = R === 'restaurant';
  const T = eat
    ? [
        ['orders', 'list', 'Orders', n(o => o.mode !== 'table')],
        ['items', 'bag', WORD[p.kind]],
        ...(p.kind === 'food' ? [['tables', 'table', 'Tables', n(o => o.mode === 'table')]] : []),
        ['money', 'cash', 'Money'],
        ['me', 'user', 'Profile'],
      ]
    : R === 'taxi'
      ? [
          ['orders', 'list', 'Rides', n(() => 1)],
          ['team', 'people', 'Drivers'],
          ['tariff', 'cash', 'Rates'],
          ['me', 'user', 'Profile'],
        ]
      : [
          ['orders', 'list', 'Applications', n(() => 1)],
          ['items', 'bag', 'Services'],
          ['money', 'cash', 'Money'],
          ['me', 'user', 'Profile'],
        ];
  const t = S.tab || 'orders';
  return shell(
    esc(p.name),
    T,
    {
      orders: eat ? board : jobsTab,
      items: itemsTab,
      tables: tablesTab,
      money: moneyTab,
      me: firm,
      team,
      tariff,
    }[t](p),
    markup`
      <button class="sw ${p.closed ? '' : 'on'}" role="switch" aria-checked="${!p.closed}" data-a="shop" data-v="${esc(p.id)}">
        <i></i>
        <span>${p.closed ? 'Closed' : 'Open now'}</span>
      </button>
    `,
  );
};

export { cabinet, ticketCard, tariff, firm, itemsTab };
