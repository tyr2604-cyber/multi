import { markup } from '../core/markup.js';
import { APP, K, day0, fill, install, kpi, notif, pinBox, pinf, shell } from './shell.js';
import * as UI from '../core/ui.js';
import { F, S, acts, area, empty, esc, ico, inp, money, need, open, tel, toast, views } from '../core/ui.js';
import { Store } from '../core/store.js';
import * as PH from '../core/photos.js';
import * as TK from '../../shared/rules.js';
import * as Maps from '../core/map.js';
import { firm, itemsTab, tariff, ticketCard } from './partner.js';
import { LANG, LANGS, trs } from '../core/i18n.js';

// Administrator
const CHECK = {
  driver: 'licence, registration, insurance and the car itself',
  courier: 'ID and phone number',
  food: 'address, menu and food safety documents',
  shop: 'address and range of goods',
  taxi: 'registration and vehicle insurance',
};
const who1 = p =>
  `${K[p.kind].one}${p.car ? `, ${esc(p.color)} ${esc(p.car)}, ${esc(p.plate)}` : p.move ? `, ${esc(p.move)}` : ''}`;
views.admin = () => {
  if (!Store.D.ver)
    return shell(
      APP[0],
      [],
      empty('quest', 'Connecting…', 'If the screen does not change, check your internet connection.'),
    );
  if (!Store.ses)
    return shell(
      APP[0],
      [],
      Store.D.setup
        ? markup`
          <form class="login">
            <div class="pic">${PH.scene('office')}</div>
            <h1>First sign-in</h1>
            <p>Enter the one-time code and choose your PIN. The code works only once.</p>
            ${inp('code', 'One-time code', { attr: 'autocomplete="off" autocapitalize="characters"' })}${pinf('pin', 'Your PIN, 6 digits')}
            <button class="btn hot wide" type="submit" data-a="setup">Create the administrator</button>
          </form>
        `
        : markup`
          <form class="login">
            <div class="pic">${PH.scene('office')}</div>
            <h1>Sign in</h1>${pinf('pin', 'PIN, 6 digits')}
            <button class="btn hot wide" type="submit" data-a="alogin">Sign in</button>
          </form>
        `,
    );
  const c = Store.conf(),
    all = Store.partners(),
    ap = Store.apps(),
    wait = ap.filter(a => a.status === 'pending'),
    os = Store.orders(),
    live = os.filter(o => !TK.closed(o)),
    late = os.filter(o => o.status === 'new' && Date.now() - o.ts > 3e5),
    on = all.filter(p => p.online),
    t = S.tab || 'day',
    D = 864e5,
    real = o => !o.demo;
  const owes = (p, os2 = os) => {
    const r = +(p.rate === '' || p.rate == null ? c.fee : p.rate);
    return (
      (os2
        .filter(
          o =>
            o.status === 'done' &&
            real(o) &&
            TK.payer(o) === p.id &&
            (o.log?.at(-1)?.t || o.ts) > (p.settled || 0),
        )
        .reduce((s, o) => s + TK.base(o), 0) *
        r) /
      100
    );
  };
  const V = {
    day: () => {
      const td = os.filter(o => o.ts > day0()),
        dn = td.filter(o => o.status === 'done' && real(o)),
        todo = [
          [c.center, 'Choose the city so the map and address search work', 'city'],
          [
            all.some(p => ['food', 'shop'].includes(p.kind) && !p.demo && p.phone),
            'Connect the first restaurant: send them the link',
            'links',
          ],
          [all.some(p => p.kind === 'courier'), 'Invite the first courier: send them the link', 'links'],
          [Store.pushIs(), 'Turn on notifications about applications and orders', 'push'],
        ].filter(x => !x[0]);
      return markup`${
        todo.length
          ? markup`
          <div class="todo">
            <b>Start with this</b>
            ${todo.map(([, x, v]) => `<button data-a="${v === 'push' ? 'push' : 'todo'}" data-v="${v}">${ico('check')}<span>${x}</span></button>`).join('')}
          </div>
        `
          : ''
      }${
        wait.length
          ? markup`
          <button class="live" data-a="tab" data-v="apps">${ico('people')}
            <span class="grow">
              <b>
                <span>New applications:</span> ${wait.length}
              </b>
              <br>
              <span class="sm">People are waiting for your decision</span>
            </span>
          </button>
        `
          : ''
      }${
        late.length
          ? markup`
          <div class="box alarm">
            <h3>Waiting more than 5 minutes</h3>
            ${late
              .slice(0, 6)
              .map(
                o =>
                  markup`
              <div class="line">
                <span>No. ${esc(o.num)}, ${esc(o.pname)}</span>
                ${tel(Store.partner(o.pid)?.phone) || '<span class="mute">no phone number</span>'}
              </div>
            `,
              )
              .join('')}
          </div>
        `
          : ''
      }${kpi([
        [td.length, 'orders today'],
        [live.length, 'in progress now'],
        [money(dn.reduce((s, o) => s + TK.base(o), 0)), 'turnover today'],
        [money(all.reduce((s, p) => s + owes(p), 0)), 'commission due'],
      ])}
        <h2 class="sh">Online now: ${on.length}</h2>
        ${Maps.box('team', on.map(p => Store.D.pos[p.id] && { lat: Store.D.pos[p.id].lat, lng: Store.D.pos[p.id].lng, i: p.kind === 'driver' ? 'car' : 'bike', id: p.id, t: p.name }).filter(Boolean), { cls: 'big' })}
      `;
    },
    apps: () =>
      (wait.length
        ? ''
        : empty(
            'quest',
            'No new applications',
            'Send people the links and applications will appear here.',
            '<button class="btn" data-a="todo" data-v="links">Show links</button>',
          )) +
      markup`
        <div class="cards wide" style="margin-top:14px">
          ${[...wait, ...ap.filter(a => a.status !== 'pending').slice(0, 30)]
            .map(
              a => markup`
            <article class="ord ${a.status === 'pending' ? 'fresh' : ''}" data-k="${esc(a.id)}">
              <div class="row sp">
                <h3>${esc(a.name)}</h3>
                <span class="tag ${{ pending: 'new', approved: 'done' }[a.status] || 'rejected'}">
                  ${{ pending: 'Awaiting decision', approved: 'Approved', rejected: 'Declined' }[a.status]}
                </span>
              </div>
              <p>${who1(a)}</p>
              ${a.co ? `<p><span>Company:</span> ${esc(Store.partner(a.co)?.name)}</p>` : ''}${a.addr ? `<p>${esc(a.addr)}</p>` : ''}${a.about ? `<p class="mute">${esc(a.about)}</p>` : ''}
              <div class="row sp">${tel(a.phone)}
                <span class="mute sm">${UI.when(a.ts)}</span>
              </div>
              ${
                a.status === 'pending'
                  ? markup`${CHECK[a.kind] ? `<p class="note"><span>Check</span> <span>${CHECK[a.kind]}</span></p>` : ''}
                <div class="two">
                  <button class="btn go" data-a="yes" data-v="${esc(a.id)}">Approve</button>
                  <button class="btn lite" data-a="no" data-v="${esc(a.id)}">Decline</button>
                </div>
              `
                  : a.why
                    ? `<p class="mute">${esc(a.why)}</p>`
                    : ''
              }
            </article>
          `,
            )
            .join('')}
        </div>
      `,
    who: () => {
      if (F.aid && Store.partner(F.aid)) return cardOf(Store.partner(F.aid));
      const k = F.ak || 'real',
        q = (F.wq || '').toLowerCase(),
        l = all.filter(
          p =>
            (k === 'real' ? !p.demo : k === 'demo' ? p.demo : p.kind === k) &&
            (!q || (p.name + p.phone).toLowerCase().includes(q)),
        );
      return markup`
        <div class="find" style="margin:14px 0 0;box-shadow:none;border:1.5px solid var(--line)">${ico('find')}
          <input id="f-wq" data-f="wq" data-live value="${esc(F.wq)}" placeholder="Name or phone" aria-label="Search" type="search">
        </div>
        <div class="chips" style="margin-top:8px">
          ${[['real', 'Real'], ...Object.keys(K).map(x => [x, K[x].many]), ['demo', 'Examples']].map(([x, n]) => `<button class="chip ${k === x ? 'on' : ''}" data-a="set" data-v="ak:${x}">${n}</button>`).join('')}
        </div>
        ${
          l.length
            ? markup`
          <div class="cmp">
            ${l
              .map(
                p => markup`
              <button data-a="aopen" data-v="${esc(p.id)}">
                <b>${esc(p.name)}${p.demo ? ' <span class="tag">Example</span>' : ''}</b>
                <small>${who1(p)}${p.phone && !p.demo ? ', ' + esc(p.phone) : ''}</small>
                <span class="tag ${p.blocked ? 'rejected' : p.online ? 'done' : ''}">
                  ${p.blocked ? 'Access closed' : p.online ? 'Online' : p.closed ? 'Closed' : 'Active'}
                </span>
              </button>
            `,
              )
              .join('')}
          </div>
        `
            : '<p class="mute">Nobody found.</p>'
        }
      `;
    },
    all: () => {
      const f = F.af || 'live',
        l =
          f === 'live'
            ? live
            : f === 'done'
              ? os.filter(TK.closed)
              : os.filter(o => o.kind === f || o.mode === f);
      return markup`
        <div class="chips" style="margin-top:14px">
          ${[
            ['live', 'In progress'],
            ['delivery', 'Delivery'],
            ['table', 'Tables'],
            ['taxi', 'Taxi'],
            ['done', 'Completed'],
          ]
            .map(
              ([k, n]) =>
                `<button class="chip ${f === k ? 'on' : ''}" data-a="set" data-v="af:${k}">${n}</button>`,
            )
            .join('')}
        </div>
        ${
          l.length
            ? markup`
          <div class="cards wide">
            ${l
              .slice(0, 80)
              .map(o => ticketCard(o, 1))
              .join('')}
          </div>
        `
            : empty('shop', 'No orders here', 'They appear as soon as they are placed.')
        }
      `;
    },
    money: () => {
      const l = all
          .map(p => [p, owes(p)])
          .filter(x => x[1] > 0)
          .sort((a, b) => b[1] - a[1]),
        m = os.filter(o => o.status === 'done' && real(o));
      return markup`${kpi([
        [money(l.reduce((s, x) => s + x[1], 0)), 'due'],
        [
          money(m.filter(o => o.ts > day0() - 6 * D).reduce((s, o) => s + TK.base(o), 0)),
          'turnover in 7 days',
        ],
        [money(m.length ? m.reduce((s, o) => s + o.total, 0) / m.length : 0), 'average order'],
        [
          `${(() => {
            const c = {};
            m.forEach(o => (c[o.phone] = (c[o.phone] || 0) + 1));
            const v = Object.values(c);
            return v.length ? Math.round((v.filter(n => n > 1).length / v.length) * 100) : 0;
          })()}%`,
          'customers returned',
        ],
      ])}
        <h2 class="sh">Who owes commission</h2>
        ${
          l.length
            ? markup`
          <div class="list">
            ${l
              .map(
                ([p, v]) => markup`
              <div class="line box">
                <span>
                  <b>${esc(p.name)}</b>
                  <br>
                  <span class="mute sm">${K[p.kind].one}, ${+(p.rate === '' || p.rate == null ? c.fee : p.rate)}%</span>
                </span>
                <b class="price">${money(v)}</b>
                <button class="btn small" data-a="settle" data-v="${esc(p.id)}">Received</button>
              </div>
            `,
              )
              .join('')}
          </div>
        `
            : '<p class="mute">No debts. Commission appears after the first completed orders.</p>'
        }
        <button class="btn lite" data-a="csv" style="margin-top:20px">Download orders for accounting</button>
      `;
    },
    set: () => {
      if (!F._c) {
        F._c = 1;
        F.ctitle = c.title;
        F.cfee = c.fee;
      }
      return markup`
        <div class="cols">
          <div class="stack-v">
            <div class="box" id="links">
              <h2>Links to share</h2>
              ${[
                ['', 'Customers'],
                ['courier/', 'Couriers'],
                ['driver/', 'Drivers'],
                ['restaurant/', 'Restaurants and shops'],
                ['taxi/', 'Taxi companies'],
                ['partner/', 'Services, handymen, leisure'],
              ]
                .map(
                  ([u, n]) =>
                    markup`
                <div class="line">
                  <span>${n}
                    <br>
                    <span class="sm mute">${esc(location.host)}/${u}</span>
                  </span>
                  <button class="btn lite small" data-a="copy" data-v="${u}">Copy</button>
                </div>
              `,
                )
                .join('')}
            </div>
            <div class="box">
              <h2>City</h2>
              <p>${c.center ? `<b>${esc(c.city)}</b>` : 'Not set'}</p>
              <button class="btn ${c.center ? 'lite' : 'hot'}" data-a="city">${c.center ? 'Edit' : 'Choose the city'}</button>
            </div>
          </div>
          <div class="stack-v">
            <div class="box">
              <h2>Terms</h2>${inp(
                'ctitle',
                'Main screen title',
              )}${inp('cfee', 'Default commission, %', { type: 'number', attr: 'min="0" max="50"' })}
              <button class="btn hot" data-a="conf">Save</button>
            </div>
            <div class="box">
              <h3>Example businesses</h3>
              <p class="mute">They help to demonstrate the app. Turn them off before the public launch.</p>
              <button class="sw ${c.demo ? 'on' : ''}" role="switch" aria-checked="${!!c.demo}" data-a="demo">
                <i></i>
                <span>${c.demo ? 'Shown' : 'Hidden'}</span>
              </button>
            </div>${install()}${notif()}${pinBox()}
            <button class="btn lite" data-a="lang">
              <span>Language</span>: ${LANGS[LANG]}
            </button>
            <button class="btn lite" data-a="out">Sign out</button>
          </div>
        </div>
      `;
    },
  };
  return shell(
    c.city ? esc(c.city) : APP[0],
    [
      ['day', 'home', 'Today', late.length],
      ['apps', 'bell', 'Applications', wait.length],
      ['who', 'people', 'People'],
      ['all', 'list', 'Orders'],
      ['money', 'cash', 'Money'],
      ['set', 'gear', 'More'],
    ],
    (V[t] || V.day)(),
  );
};
const cardOf = p => {
  fill(p);
  const id = esc(p.id),
    rid = ['courier', 'driver'].includes(p.kind);
  return markup`
    <button class="back" data-a="aopen" data-v="">${ico('back')}
      <span>Everyone</span>
    </button>
    <div class="box">
      <div class="row sp">
        <h2>${esc(p.name)}</h2>
        <span class="tag ${p.blocked ? 'rejected' : 'done'}">${p.blocked ? 'Access closed' : 'Access open'}</span>
      </div>
      <p>${who1(p)}</p>
      <div class="row">
        <button class="btn small" data-a="access" data-v="${id}">Issue a new PIN</button>
        <button class="btn lite small" data-a="block" data-v="${id}">${p.blocked ? 'Open access' : 'Close access'}</button>
        ${
          rid
            ? ''
            : markup`
          <button class="btn lite small" data-a="top" data-v="${id}">${p.top ? 'Remove from ads' : 'Promote to the top as an ad'}</button>
        `
        }
      </div>
      <div class="row" style="align-items:end">
        <div class="grow">
          ${inp('p_rate', `Own commission, %`, { type: 'number', ph: String(Store.conf().fee) })}
        </div>
        <button class="btn lite" data-a="rate" data-v="${id}">Save</button>
      </div>
    </div>
    ${
      rid
        ? markup`
      <div class="box" style="margin-top:14px">${inp('p_name', 'Name')}${inp('p_phone', 'Phone', {
        type: 'tel',
      })}${p.kind === 'driver' ? `${inp('p_car', 'Car')}<div class="two">${inp('p_color', 'Colour')}${inp('p_plate', 'Plate number')}</div>` : inp('p_move', 'How they deliver')}
        <button class="btn hot" data-a="save-p" data-v="${id}">Save</button>
      </div>
    `
        : (p.kind === 'taxi' ? tariff(p) : '') + firm(p, 1) + (p.kind === 'taxi' ? '' : itemsTab(p))
    }
  `;
};
// Spreadsheet of completed orders. A leading apostrophe stops Excel from running text as a formula
const cell = v =>
  `"${String(v ?? '')
    .replace(/^[=+\-@]/, "'$&")
    .replaceAll('"', '""')}"`;
acts.csv = () => {
  const rows = Store.orders()
    .filter(o => o.status === 'done' && !o.demo)
    .map(o => [
      new Date(o.ts).toISOString().slice(0, 16).replace('T', ' '),
      o.num,
      o.pname,
      trs(TK.MODE[o.mode]),
      trs(TK.PAY[o.pay]),
      o.total,
      TK.base(o),
    ]);
  const head = ['date', 'order', 'business', 'type', 'payment', 'total', 'commission base'];
  const text = '\ufeff' + [head, ...rows].map(r => r.map(cell).join(';')).join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
  link.download = 'orders.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};

Object.assign(acts, {
  setup: async () => {
    need(F.code?.trim(), 'Enter the code', 'code');
    need(/^\d{6}$/.test(F.pin || ''), 'The PIN has 6 digits', 'pin');
    await Store.setup({ code: F.code, pin: F.pin });
    F.pin = F.code = '';
    toast('Done. Now choose the city.');
  },
  alogin: async () => {
    need(/^\d{6}$/.test(F.pin || ''), 'Enter 6 digits', 'pin');
    await Store.login({ route: 'admin', pin: F.pin });
    F.pin = '';
  },
  todo: v => {
    if (v === 'city') return acts.city();
    S.tab = 'set';
    setTimeout(() => document.getElementById('links')?.scrollIntoView(), 80);
  },
  city: () =>
    Maps.choose(
      'Your city',
      Store.conf().center,
      p => Store.write('conf', 'main', { city: p.text.split(',')[0], center: p }),
      true,
    ),
  yes: async id => {
    await Store.post('decide', { id, ok: true });
    toast('Access is open, the person can sign in now');
  },
  no: id => {
    F.why = '';
    open(
      () =>
        markup`
          <h2>Decline the application</h2>
          ${area('why', 'Reason, the person will see it', 'For example, car documents are needed')}
          <button class="btn hot" data-a="no2" data-v="${esc(id)}">Decline</button>
          <button class="btn lite" data-a="shut">Close</button>
        `,
    );
  },
  no2: async id => {
    S.sheet = null;
    await Store.post('decide', { id, ok: false, why: F.why });
  },
  aopen: id => {
    F.aid = id;
    F._p = '';
    scrollTo(0, 0);
  },
  access: id => {
    const p = Store.partner(id);
    F.xphone = p.demo ? '' : p.phone || '';
    F.xpin = Store.newPin();
    open(
      () =>
        markup`
          <h2>
            <span>Access for</span> ${esc(p.name)}
          </h2>
          ${inp('xphone', "Partner's phone", { type: 'tel', ph: '+49' })}
          <p class="pinbig">${esc(F.xpin)}</p>
          <p class="mute">Give the PIN in person or by phone. They can change it in their profile. The old PIN will stop working.</p>
          <button class="btn hot" data-a="access2" data-v="${esc(id)}">Save access</button>
          <button class="btn lite" data-a="shut">Close</button>
        `,
    );
  },
  access2: async id => {
    need(String(F.xphone).replace(/\D/g, '').length >= 9, 'Check the phone number', 'xphone');
    await Store.post('pin', { id, pin: F.xpin, phone: F.xphone });
    S.sheet = null;
    F._p = '';
    toast('Access saved');
  },
  block: id => Store.write('partners', id, { blocked: !Store.partner(id).blocked }),
  top: id => Store.write('partners', id, { top: !Store.partner(id).top }),
  rate: async id => {
    await Store.write('partners', id, { rate: F.p_rate });
    toast('Saved');
  },
  settle: id =>
    open(
      () =>
        markup`
          <h2>Commission received?</h2>
          <p>Due ${esc(Store.partner(id).name)} will be cleared and a new count starts now.</p>
          <button class="btn hot" data-a="settle2" data-v="${esc(id)}">Yes, received</button>
          <button class="btn lite" data-a="shut">No</button>
        `,
    ),
  settle2: async id => {
    S.sheet = null;
    await Store.write('partners', id, { settled: true });
  },
  copy: async u => {
    try {
      await navigator.clipboard.writeText(document.baseURI + u);
      toast('Link copied');
    } catch {
      toast(document.baseURI + u);
    }
  },
  conf: async () => {
    const fee = +F.cfee;
    need(fee >= 0 && fee <= 50, 'Commission from 0 to 50%', 'cfee');
    await Store.write('conf', 'main', { title: F.ctitle, fee });
    toast('Saved');
  },
  demo: () => Store.write('conf', 'main', { demo: !Store.conf().demo }),
});
