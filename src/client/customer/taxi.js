import { markup } from '../core/markup.js';
import { F, acts, esc, ico, inp, money, seg, views } from '../core/ui.js';
import * as TK from '../../shared/rules.js';
import { live, shell } from './shell.js';
import * as Maps from '../core/map.js';
import * as SC from '../core/vehicles.js';
import { me, pays, sent, who } from './cart.js';
import { Store } from '../core/store.js';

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
            <b>${p ? esc(p.text) : 'Выбрать на карте'}</b>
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
              <h1>Такси</h1>${A && B ? `<b>${String(km).replace('.', ',')} км</b>` : ''}
            </div>
            ${Maps.box('taxi', [A && { ...A, i: 'a' }, B && { ...B, i: 'b' }], { route: 1 })}
            <div class="stack-v" style="gap:8px">${row('A', 'a', 'Откуда', A)}${row('B', 'b', 'Куда', B)}
              <div class="row">
                <button class="btn lite small" data-a="here">${ico('pin')}
                  <span>Я здесь</span>
                </button>
                ${A && B ? `<button class="btn lite small" data-a="flip">${ico('swap')}<span>Поменять местами</span></button>` : ''}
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
                    <b>${esc(p.name)}</b>${p.demo ? ' <span class="tag">Пример</span>' : ''}
                    <br>
                    <span class="sm mute">
                      <span>подача</span> ${+p.wait} <span>мин</span>
                    </span>
                  </span>
                  <span class="price">${v ? money(v) : ''}</span>
                </button>
              `,
                  )
                  .join('') || '<p>Сейчас нет свободных служб такси.</p>'
              }
            </div>
            ${inp('entr', 'Комментарий водителю', { ph: 'Подъезд, ребёнок, багаж' })}${who()}${pays()}
            <button class="btn hot wide" data-a="ride" ${km && pick ? '' : 'disabled'}>
              ${km ? `<span>Вызвать за</span> ${money(pick?.v)}` : 'Укажите, откуда и куда'}
            </button>
          </div>
        </div>
      </div>
    `,
  );
};
acts.way = k =>
  Maps.choose(k === 'A' ? 'Откуда едем' : 'Куда едем', F[k] || (k === 'B' ? F.A : null), p => {
    F[k] = p;
  });
acts.here = async () => {
  const p = await Maps.locate();
  p.text = (await Maps.reverse(p)) || 'Моё место';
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
