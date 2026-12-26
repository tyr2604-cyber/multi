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
          <h1 style="margin-bottom:18px">Мои заказы</h1>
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
                    <span>№ ${esc(o.num)}, ${UI.when(o.ts)}</span>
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
                  'Заказов ещё нет',
                  'Здесь будет видно, где курьер и когда приедет такси.',
                  '<button class="btn" data-a="go" data-v="client">Выбрать услугу</button>',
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
          ${empty('quest', 'Заказ не найден', 'Он виден только на устройстве, с которого его сделали.', '<button class="btn" data-a="go" data-v="orders">Мои заказы</button>')}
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
              <span>Мои заказы</span>
            </button>
            <h1>${TK.STATUS[o.status]}</h1>
            <p class="mute">
              <span>${esc(o.pname)}</span>, <span>заказ</span> № ${esc(o.num)}
            </p>
            ${o.demo ? '<p class="warn">Пробный заказ: это заведение показано для примера.</p>' : ''}${
              left && ['cooking', 'accepted'].includes(o.status)
                ? `<p class="eta"><span>Готово примерно через</span> <b>${left} <span>мин</span></b></p>`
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
                <span>${o.mode === 'ride' ? 'Машина' : 'Курьер'} на карте, обновлено в</span> ${UI.time(pos.t)}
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
                  ? `<div class="box"><h3>Спасибо за отзыв</h3><p>${'★'.repeat(+o.review.stars)} ${esc(o.review.text)}</p></div>`
                  : markup`
              <div class="box">
                <h3>Как всё прошло?</h3>
                <div class="stars">
                  ${[1, 2, 3, 4, 5]
                    .map(
                      n => markup`
                    <button class="${(F.stars || 0) >= n ? 'on' : ''}" data-a="star" data-v="${n}" aria-label="Оценка ${n}">★</button>
                  `,
                    )
                    .join('')}
                </div>${area('rev', 'Отзыв', 'Что понравилось, что исправить')}
                <button class="btn" data-a="review" data-v="${esc(o.id)}">Оставить отзыв</button>
              </div>
            `
                : ''
            }
            <div class="box">
              ${
                cur
                  ? markup`
                <div class="line">
                  <span>${o.mode === 'ride' ? 'Водитель' : 'Курьер'}</span>
                  <b>${esc(cur.name)}</b>
                </div>
                ${cur.car ? `<div class="line"><span>${esc(cur.color)} ${esc(cur.car)}</span><b class="plate">${esc(cur.plate)}</b></div>` : ''}
              `
                  : ''
              }
              <div class="row sp">
                <span>Телефон</span>
                ${tel(cur?.phone || p.phone) || '<span class="mute">Телефон скоро появится</span>'}
              </div>
              ${
                !TK.closed(o) && !Store.pushIs()
                  ? `<button class="btn lite" data-a="push">${ico('bell')}<span>Сообщать о заказе</span></button>`
                  : ''
              }${
                o.date
                  ? markup`
                <div class="line">
                  <span>Когда</span>
                  <b>${esc(o.date.split('-').reverse().join('.'))}, ${esc(o.time)}</b>
                </div>
              `
                  : ''
              }${
                o.table
                  ? `<div class="line"><span>Стол</span><b>${+o.table}, <span>гостей</span> ${+o.guests}</b></div>`
                  : ''
              }${
                o.pay === 'transfer' && !o.paid && !TK.closed(o)
                  ? markup`
                <p>
                  ${p.pay ? `<span>Реквизиты для перевода:</span> <b>${esc(p.pay)}</b>` : 'Реквизиты для перевода партнёр сообщит после подтверждения.'}
                </p>
              `
                  : ''
              }${
                o.status === 'new' || (o.mode === 'ride' && o.status === 'accepted')
                  ? `<button class="btn lite" data-a="cancel" data-v="${esc(o.id)}">Отменить заказ</button>`
                  : ''
              }${TK.closed(o) && (o.items || []).length && ['food', 'shop'].includes(o.kind) ? `<button class="btn" data-a="again" data-v="${esc(o.id)}">Повторить заказ</button>` : ''}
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
  toast('Готово, сообщим даже при закрытом приложении');
};
acts.star = n => {
  F.stars = +n;
};
acts.review = async id => {
  need(F.stars, 'Поставьте оценку от 1 до 5');
  await Store.write('orders', id, { review: { stars: F.stars, text: (F.rev || '').slice(0, 500) } });
  F.stars = 0;
  F.rev = '';
  toast('Отзыв опубликован');
};
acts.cancel = async id => {
  await Store.write('orders', id, { status: 'cancelled' });
  toast('Заказ отменён');
};
acts.again = id => {
  const o = Store.orders().find(x => x.id === id);
  cart.pid = o.pid;
  cart.n = Object.fromEntries(o.items.map(i => [i.id, i.n]));
  saveCart();
  go('cart');
};
