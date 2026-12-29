import { markup } from '../core/markup.js';
import { Store } from '../core/store.js';
import * as TK from '../../shared/rules.js';
import * as UI from '../core/ui.js';
import { F, S, esc, ico, inp, money } from '../core/ui.js';
import * as Maps from '../core/map.js';
import { follow, here, watch } from './geo.js';
import { APP, R, day0, digits, fill, install, kpi, notif, pinBox, shell } from './shell.js';
import { LANG, LANGS, decimal, trs } from '../core/i18n.js';
import * as PH from '../core/photos.js';
import { moneyTab } from './money.js';

// Rides and deliveries: one large button per step
const mineNow = p => Store.orders().filter(o => o.courier === p.id && !TK.closed(o)),
  pay = o => (o.mode === 'ride' ? o.total : o.cfee || 0);
const km = (a, b) => (a?.lat && b?.lat ? TK.dist(a, b) : 0),
  kmt = n => (n ? `${decimal(n)} km` : '');
const cash = o =>
  o.paid
    ? '<b class="ok">Paid</b>'
    : o.pay === 'cash'
      ? `<span>Collect in cash</span> <b>${money(o.total)}</b>`
      : `<span>The customer transfers</span> <b>${money(o.total)}</b>`;
const goal = o => {
  // Where to go now and what to press
  if (o.mode === 'ride')
    return {
      accepted: ['Pick up the customer', o.ride.from, 'I have arrived', 'arrived'],
      arrived: ['Wait for the customer', o.ride.from, "Let's go", 'riding'],
      riding: ['Drive the customer', o.ride.to, 'Finish', 'done'],
    }[o.status];
  return {
    cooking: ['Go to the restaurant', o.from, 'The food is being prepared', ''],
    ready: ['Collect the order', o.from, 'Picked up, going to the customer', 'onway'],
    onway: ['Deliver to the customer', o.to, 'Finish', 'done'],
  }[o.status];
};
const job = o => {
  const [t, to, btn, next] = goal(o),
    shop = Store.partner(o.pid) || {},
    ride = o.mode === 'ride',
    atShop = !ride && o.status !== 'onway',
    addr = ride ? to.text : atShop ? shop.addr : o.addr,
    due = next === 'done' && !o.paid && o.total;
  return markup`
    <section class="job" data-k="job-${esc(o.id)}">
      ${Maps.box('job' + o.id, [ride ? { ...o.ride.from, i: 'a' } : o.from && { ...o.from, i: 'home' }, (ride ? o.ride.to : o.to) && { ...(ride ? o.ride.to : o.to), i: 'b' }, here && { ...here, i: ride ? 'car' : 'bike' }], { route: 1, cls: 'big' })}
      <div class="jcard">
        <div class="row sp">
          <h2>${t}</h2>
          <span class="tag">No. ${esc(o.num)}</span>
        </div>
        <p class="big">${esc(atShop ? shop.name : '') || ''}${atShop && addr ? ', ' : ''}${esc(addr) || (atShop ? '' : 'Ask for the address by phone')}</p>
        ${!atShop && !ride && o.to?.text && !o.addr.includes(o.to.text) ? `<p class="mute">${esc(o.to.text)}</p>` : ''}${o.note ? `<p class="note">${esc(o.note)}</p>` : ''}
        <div class="two">
          <a class="btn lite" href="${esc(Maps.nav(to, addr))}" target="_blank" rel="noopener">${ico('nav')}
            <span>Navigate</span>
          </a>
          ${
            (atShop ? shop.phone : o.phone)
              ? markup`
            <a class="btn lite" href="tel:${esc(digits(atShop ? shop.phone : o.phone))}">${ico('phone')}
              <span>${atShop ? 'Restaurant' : esc(o.name)}</span>
            </a>
          `
              : '<span class="btn lite mute">No phone number</span>'
          }
        </div>${atShop && !ride ? UI.items(o) : ''}
        <div class="line">
          <span>${cash(o)}</span>
          <span class="mute">
            <span>You earn</span> ${money(pay(o))}
          </span>
        </div>
        ${
          next
            ? markup`
          <button class="btn go" data-a="${due ? 'paydone' : 'next'}" data-v="${esc(o.id)}">
            ${due ? `<span><span>Received</span> ${money(o.total)}, <span>finish</span></span>` : btn}
          </button>
        `
            : `<p class="wait">${btn}${o.eta ? `, <span>ready at</span> ${UI.time(o.eta)}` : ''}</p>`
        }${['accepted', 'cooking', 'ready'].includes(o.status) ? `<button class="link" data-a="drop" data-v="${esc(o.id)}">Give up this order</button>` : ''}
      </div>
    </section>
  `;
};
const offer = o => {
  const A = o.mode === 'ride' ? o.ride.from : o.from,
    B = o.mode === 'ride' ? o.ride.to : o.to,
    far = km(here, A);
  return markup`
    <article class="ord fresh" data-k="${esc(o.id)}">
      <div class="row sp">
        <b class="sum">${money(pay(o))}</b>
        <span class="mute">${far ? `<span>to you</span> ${kmt(far)}` : ''}</span>
      </div>
      ${
        o.mode === 'ride'
          ? markup`
        <p class="way2">
          <b class="mk a"></b>${esc(A.text) || 'Point on the map'}
        </p>
        <p class="way2">
          <b class="mk b"></b>${esc(B.text) || 'Point on the map'}
        </p>
        <p class="mute">${kmt(o.km)}, <span>${TK.CLASSES[o.ride.cls][0]}</span>, <span>${TK.PAY[o.pay]}</span></p>
      `
          : markup`
        <h3>${esc(o.pname)}</h3>
        <p class="mute">${esc(Store.partner(o.pid)?.addr)}</p>
        <p>${A && B ? `<span>trip</span> ${kmt(km(A, B))}, ` : ''}
          <span>
            ${o.status === 'ready' ? 'ready now' : o.eta ? `${trs('ready at')} ${UI.time(o.eta)}` : 'being prepared'}
          </span>
        </p>
      `
      }${o.demo ? '<span class="tag">Example</span>' : ''}
      <button class="btn go" data-a="take" data-v="${esc(o.id)}">Take it</button>
    </article>
  `;
};
const work = p => {
  const act = mineNow(p).sort((a, b) => (b.status === 'onway') - (a.status === 'onway') || a.ts - b.ts),
    free = Store.orders()
      .filter(o => o.free)
      .sort((a, b) =>
        here
          ? km(here, a.mode === 'ride' ? a.ride.from : a.from) -
            km(here, b.mode === 'ride' ? b.ride.from : b.from)
          : a.ts - b.ts,
      ),
    today = Store.orders().filter(o => o.courier === p.id && o.status === 'done' && o.ts > day0());
  if (p.online && watch == null && navigator.geolocation) {
    follow();
  }
  const cur = act.find(o => o.id === F.cur) || act[0],
    room = R === 'driver' ? !act.length : act.length < 3;
  const pick =
    act.length > 1
      ? markup`
        <div class="chips">
          ${act
            .map(
              o => markup`
            <button class="chip ${o === cur ? 'on' : ''}" data-a="set" data-v="cur:${esc(o.id)}">No. ${esc(o.num)}</button>
          `,
            )
            .join('')}
        </div>
      `
      : '';
  return `${cur ? pick + job(cur) : ''}${
    !p.online && !cur
      ? markup`
    <div class="offl2">
      <div class="pic">${PH.scene('night')}</div>
      <h1>You are offline</h1>
      <p class="mute">Orders arrive once you go online.</p>
      <button class="btn go" data-a="onoff">Go online</button>
    </div>
  `
      : ''
  }${
    p.online && room
      ? free.length
        ? markup`
    <h2 class="sh">${cur ? 'You can take more' : 'Available orders'}</h2>
    <div class="cards wide">${free.map(offer).join('')}</div>
  `
        : cur
          ? ''
          : markup`${Maps.box('idle', [here && { ...here, i: R === 'driver' ? 'car' : 'bike' }], { cls: 'big' })}
    <div class="idle">
      <i></i>
      <div>
        <b>Looking for orders nearby</b>
        <p class="mute sm">A new order comes with a sound.</p>
      </div>
    </div>
    ${
      Store.pushIs()
        ? ''
        : markup`
      <button class="btn lite wide" data-a="push">${ico('bell')}
        <span>Send me orders even when the screen is off</span>
      </button>
    `
    }
  `
      : ''
  }${
    cur
      ? ''
      : kpi([
          [money(today.reduce((s, o) => s + pay(o), 0)), 'today'],
          [today.length, R === 'driver' ? 'rides' : 'deliveries'],
        ])
  }`;
};
const selfTab = p => {
  fill(p);
  const rv = Store.reviews(p.id);
  return markup`
    <div class="cols">
      <div class="box">
        <div class="row">
          <span class="ava">${esc(p.name[0])}</span>
          <div>
            <h2>${esc(p.name)}</h2>
            <p class="mute">
              ${rv.length ? `★ ${(rv.reduce((s, x) => s + x.stars, 0) / rv.length).toFixed(1)} (${rv.length})` : 'No ratings yet'}
            </p>
          </div>
        </div>
        <div class="line">
          <span>Phone</span>
          <b>${esc(p.phone)}</b>
        </div>
        ${
          R === 'driver'
            ? markup`${inp('p_car', 'Make and model')}
          <div class="two">${inp('p_color', 'Colour')}${inp('p_plate', 'Plate number')}</div>
        `
            : inp('p_move', 'How you deliver')
        }
        <button class="btn" data-a="save-p" data-v="${esc(p.id)}">Save</button>
      </div>
      <div class="stack-v">${install()}${notif()}${pinBox()}
        <button class="btn lite" data-a="lang">
          <span>Language</span>: ${LANGS[LANG]}
        </button>
        <button class="btn lite" data-a="out">Sign out</button>
      </div>
    </div>
  `;
};
const rider = p => {
  const t = S.tab || 'work',
    sw = markup`
      <button class="sw ${p.online ? 'on' : ''}" role="switch" aria-checked="${!!p.online}" data-a="onoff">
        <i></i>
        <span>${p.online ? 'Online' : 'Offline'}</span>
      </button>
    `;
  return shell(
    APP[0],
    [
      ['work', 'nav', 'Work', mineNow(p).length],
      ['money', 'cash', 'Earnings'],
      ['me', 'user', 'Profile'],
    ],
    t === 'money' ? moneyTab(p) : t === 'me' ? selfTab(p) : work(p),
    sw,
  );
};

export { mineNow, pay, rider };
