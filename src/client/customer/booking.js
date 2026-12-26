import { markup } from '../core/markup.js';
import { Store } from '../core/store.js';
import * as UI from '../core/ui.js';
import { F, acts, area, esc, inp, money, need, open, pic, sel } from '../core/ui.js';
import { addrBox, future, me, pays, sent, who } from './cart.js';

// Booking a service
const bookSheet = (p, i) => () => {
  const cur = (Store.partner(p.id)?.items || []).find(x => x.id === i.id) || i;
  return markup`${pic(p)}
    <h2>${esc(cur.name)}</h2>
    <p class="mute">${esc(p.name)}. ${esc(cur.desc)}</p>
    ${
      cur.unit
        ? sel(
            'qty',
            'Количество',
            (['л', 'км'].includes(cur.unit)
              ? [5, 10, 20, 30, 40, 50, 60]
              : [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]
            ).map(n => [n, n + ' ' + cur.unit]),
          )
        : ''
    }
    <div class="two">
      ${inp('date', 'День', { type: 'date', attr: `min="${UI.today()}"` })}${inp('time', 'Время', { type: 'time' })}
    </div>${p.mode === 'call' ? addrBox('Куда приехать') : ''}${who()}${area('note', 'Комментарий', p.kind === 'auto' ? 'Марка машины и что случилось' : 'Что важно знать')}${pays()}
    <div class="line">
      <b>Итого</b>
      <b class="price">${money(cur.price * (cur.unit ? +F.qty || 1 : 1))}</b>
    </div>
    <button class="btn hot wide" data-a="visit" data-v="${esc(p.id)}/${esc(i.id)}">Отправить заявку</button>
    <button class="btn lite" data-a="shut">Закрыть</button>
  `;
};
acts.book = v => {
  const [a, b] = v.split('/'),
    p = Store.partner(a),
    i = p.items.find(x => x.id === b);
  F.qty = ['л', 'км'].includes(i.unit) ? 20 : 1;
  open(bookSheet(p, i));
};
acts.visit = async v => {
  const [a, b] = v.split('/'),
    p = Store.partner(a),
    i = p.items.find(x => x.id === b),
    o = {
      pid: a,
      mode: p.mode || 'visit',
      items: [{ id: b, name: i.name, price: i.price, n: i.unit ? +F.qty || 1 : 1 }],
      ...me(),
      date: F.date,
      time: F.time,
    };
  future();
  if (o.mode === 'call') {
    need(F.addr?.trim(), 'Укажите адрес', 'addr');
    o.to = F.pt;
    o.addr = F.addr.trim().slice(0, 120);
  }
  sent(await Store.create(o));
};
