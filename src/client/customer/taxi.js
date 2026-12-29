import { markup } from '../core/markup.js';
import { F, acts, esc, ico, inp, money, seg, views } from '../core/ui.js';
import * as TK from '../../shared/rules.js';
import { live, shell } from './shell.js';
import * as Maps from '../core/map.js';
import * as SC from '../core/vehicles.js';
import { me, pays, sent, who } from './cart.js';
import { Store } from '../core/store.js';
import { decimal } from '../core/i18n.js';

// Taxi
views.taxi = () => {
  const A = F.A,
    B = F.B,
    km = A && B ? TK.dist(A, B) : 0,
    l = live(['taxi'])
      .filter(p => !p.closed)
      .map(p => ({ p, v: km ? TK.ridePrice(p, km, F.cls) : 0 }))
      .sort((a, b) => a.v - b.v);
  if (!l.some(x => x.p.id === F.co)) F.co = l[0]?.p.id;
  const pick = l.find(x => x.p.id === F.co),
    row = (k, i, t, p) =>
      markup`
        <button class="opt way" data-a="way" data-v="${k}">
          <b class="mk ${i}"></b>
          <span class="grow">
            <span class="sm mute">${t}</span>
            <br>
            <b>${p ? esc(p.text) : 'Choose on the map'}</b>
          </span>
        </button>
      `;
  return shell(
    'taxi',
    markup`
      <div class="wrap">
        <div class="cols">
          <div class="stack-v">
            <div class="row sp">
              <h1>Taxi</h1>${A && B ? `<b>${decimal(km)} km</b>` : ''}
            </div>
            ${Maps.box('taxi', [A && { ...A, i: 'a' }, B && { ...B, i: 'b' }], { route: 1 })}
            <div class="stack-v" style="gap:8px">${row('A', 'a', 'From', A)}${row('B', 'b', 'To', B)}
              <div class="row">
                <button class="btn lite small" data-a="here">${ico('pin')}
                  <span>I am here</span>
                </button>
                ${A && B ? `<button class="btn lite small" data-a="flip">${ico('swap')}<span>Swap</span></button>` : ''}
              </div>
            </div>
          </div>
          <div class="box stick">
            ${seg(
              'cls',
              Object.entries(TK.CLASSES).map(([k, v]) => [k, v[0]]),
            )}
            <div class="stack-v" style="gap:8px">
              ${
                l
                  .map(
                    ({ p, v }) => markup`
                <button class="opt ${F.co === p.id ? 'on' : ''}" data-a="set" data-v="co:${esc(p.id)}">
                  <svg viewBox="-66 -70 142 84" width="64" aria-hidden="true">
                    ${SC.car(/^#[0-9a-f]{6}$/i.test(p.color) ? p.color : '#ffcf1a', 1)}
                  </svg>
                  <span class="grow">
                    <b>${esc(p.name)}</b>${p.demo ? ' <span class="tag">Example</span>' : ''}
                    <br>
                    <span class="sm mute">
                      <span>arrives in</span> ${+p.wait} <span>min</span>
                    </span>
                  </span>
                  <span class="price">${v ? money(v) : ''}</span>
                </button>
              `,
                  )
                  .join('') || '<p>No taxi companies available right now.</p>'
              }
            </div>
            ${inp('entr', 'Comment for the driver', { ph: 'Entrance, child, luggage' })}${who()}${pays()}
            <button class="btn hot wide" data-a="ride" ${km && pick ? '' : 'disabled'}>
              ${km ? `<span>Order for</span> ${money(pick?.v)}` : 'Choose where from and where to'}
            </button>
          </div>
        </div>
      </div>
    `,
  );
};
acts.way = k =>
  Maps.choose(k === 'A' ? 'Where from' : 'Where to', F[k] || (k === 'B' ? F.A : null), p => {
    F[k] = p;
  });
acts.here = async () => {
  const p = await Maps.locate();
  p.text = (await Maps.reverse(p)) || 'My location';
  F.A = p;
};
acts.flip = () => {
  [F.A, F.B] = [F.B, F.A];
};
acts.ride = async () => {
  const id = await Store.create({
    pid: F.co,
    mode: 'ride',
    ride: { from: F.A, to: F.B, cls: F.cls },
    items: [],
    ...me(),
    note: (F.entr || '').slice(0, 200),
  });
  F.entr = '';
  F.B = null;
  sent(id);
};
