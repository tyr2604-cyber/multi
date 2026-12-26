import { markup } from '../core/markup.js';
import { Store } from '../core/store.js';
import { R, day0, kpi } from './shell.js';
import { pay } from './rider.js';
import * as TK from '../../shared/rules.js';
import * as UI from '../core/ui.js';
import { esc, money } from '../core/ui.js';
import { LANG, LOCALE } from '../core/i18n.js';

// Money: the same honest view for everyone, including what they owe the service
const moneyTab = p => {
  const l = Store.orders().filter(
      o => o.status === 'done' && (R === 'courier' || R === 'driver' ? o.courier === p.id : o.pid === p.id),
    ),
    at = o => o.log?.at(-1)?.t || o.ts,
    val = o => (R === 'courier' || R === 'driver' ? pay(o) : TK.base(o)),
    sum = f => money(l.filter(f).reduce((s, o) => s + val(o), 0)),
    D = 864e5,
    rate = +(p.rate === '' || p.rate == null ? Store.conf().fee : p.rate);
  const owe =
      R === 'courier'
        ? 0
        : (l
            .filter(o => TK.payer(o) === p.id && at(o) > (p.settled || 0))
            .reduce((s, o) => s + TK.base(o), 0) *
            rate) /
          100,
    hand =
      R === 'courier'
        ? l.filter(o => o.pay === 'cash' && at(o) > day0()).reduce((s, o) => s + o.total - pay(o), 0)
        : 0;
  const days = Array.from({ length: 7 }, (_, i) => {
      const a = day0() - (6 - i) * D;
      return [
        new Date(a + 4e7).toLocaleDateString(LOCALE[LANG], { weekday: 'short' }),
        l.filter(o => at(o) >= a && at(o) < a + D).reduce((s, o) => s + val(o), 0),
      ];
    }),
    mx = Math.max(1, ...days.map(d => d[1]));
  return markup`${kpi([
    [sum(o => at(o) > day0()), 'сегодня'],
    [sum(o => at(o) > day0() - 6 * D), 'за 7 дней'],
    [l.length, 'заказов за 60 дней'],
  ])}
    <div class="days">
      ${days.map(([d, v]) => `<div><i style="height:${Math.max(2, (v / mx) * 100)}%"></i><span>${d}</span></div>`).join('')}
    </div>
    ${
      R === 'courier'
        ? markup`
      <div class="box">
        <div class="line">
          <span>Передать ресторанам из сегодняшних наличных</span>
          <b class="price">${money(hand)}</b>
        </div>
      </div>
    `
        : R === 'taxi'
          ? ''
          : markup`
      <div class="box">
        <div class="line">
          <span>
            <span>Комиссия сервиса</span> ${rate}%</span>
          <b class="price">${money(owe)}</b>
        </div>
        <p class="sm mute">
          ${p.settled ? `<span>Последний расчёт</span> ${UI.when(p.settled)}` : 'Расчётов ещё не было.'}
        </p>
      </div>
    `
    }
    <h2 class="sh">История</h2>
    <div class="list">
      ${
        l
          .slice(0, 50)
          .map(
            o =>
              markup`
        <div class="line box">
          <span>
            <b>№ ${esc(o.num)}</b>, ${UI.when(at(o))}
            <br>
            <span class="mute sm">
              ${o.mode === 'ride' ? esc(o.ride.to.text) : esc(R === 'courier' ? o.pname : o.name)}
            </span>
          </span>
          <b>${money(val(o))}</b>
        </div>
      `,
          )
          .join('') || '<p class="mute">Здесь появятся завершённые заказы.</p>'
      }
    </div>
  `;
};

export { moneyTab };
