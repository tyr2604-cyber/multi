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
  return `<span class="tm ${m >= (o.status === 'new' ? 5 : 40) ? 'late' : ''}">${m} <span>мин</span></span>`;
};
const contact = o =>
  markup`${
    o.date
      ? markup`
      <p>
        <b>${esc(o.date.split('-').reverse().slice(0, 2).join('.'))}, ${esc(o.time)}</b>
        ${o.table ? `, <span>стол</span> ${+o.table}, <span>гостей</span> ${+o.guests}` : ''}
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
          <b class="sm">Принять, готово через</b>
          <div class="etas">
            ${[20, 30, 45, 60].map(n => `<button class="btn hot" data-a="accept" data-v="${id}/${n}">${n} <span>мин</span></button>`).join('')}
          </div>
        </div>
      `
      : can
        ? markup`
          <button class="btn go" data-a="${due ? 'paydone' : 'next'}" data-v="${id}">
            ${due ? `<span><span>Получили</span> ${money(o.total)}, <span>завершить</span></span>` : m.next === 'done' && o.mode === 'pickup' ? 'Выдать' : TK.NEXT[m.next]}
          </button>
        `
        : m && o.mode === 'delivery'
          ? markup`
            <p class="wait">
              ${cur ? `${esc(cur.name)} <a href="tel:${esc(digits(cur.phone))}">${esc(cur.phone)}</a>` : 'Ищем курьера'}
            </p>
            ${!cur && !admin ? `<button class="link" data-a="self" data-v="${id}">Доставим сами</button>` : ''}
          `
          : m
            ? `<p class="wait">${o.mode === 'ride' ? (cur ? esc(cur.name) : 'Ищем водителя') : ''}</p>`
            : '';
  return markup`
    <article class="ord ${o.status === 'new' ? 'fresh' : ''}" data-k="${id}">
      <div class="row sp">
        <h3>№ ${esc(o.num)} <span class="tag">${TK.MODE[o.mode]}</span>${
          o.demo ? ' <span class="tag">Пример</span>' : ''
        }
        </h3>${TK.closed(o) ? UI.tag(o) : waitT(o)}
      </div>${admin ? `<b>${esc(o.pname)}</b> ${UI.tag(o)}` : ''}${o.fresh && o.status === 'new' ? '<p class="note">Новый клиент, позвоните</p>' : ''}
        ${UI.items(o)}${contact(o)}
      <div class="row sp">
        <span class="${o.paid ? 'ok' : 'bad'}">
          <b>
            ${!o.total ? 'Без предзаказа' : o.paid ? 'Оплачен' : 'Не оплачен'}
          </b>
        </span>
        <b class="price">${money(o.total)}</b>
      </div>${main}
      <div class="row">
        ${
          !TK.closed(o)
            ? markup`
          <button class="btn lite small" data-a="deny" data-v="${id}">${o.status === 'new' ? 'Отклонить' : 'Отменить'}</button>
        `
            : ''
        }${
          o.paid || !o.total || TK.closed(o) || due
            ? ''
            : `<button class="btn lite small" data-a="paid" data-v="${id}">Оплата получена</button>`
        }${o.mode === 'ride' ? '' : `<button class="btn lite small" data-a="chek" data-v="${id}">Чек</button>`}
      </div>
    </article>
  `;
};
const board = p => {
  const l = Store.orders()
      .filter(o => o.pid === p.id && o.mode !== 'table' && !TK.closed(o))
      .sort((a, b) => a.ts - b.ts),
    C = [
      ['Новые', o => o.status === 'new'],
      ['Готовим', o => o.status === 'cooking'],
      ['Готовы и в пути', o => ['ready', 'onway'].includes(o.status)],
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
          p.closed ? 'Вы закрыты' : 'Ждём первый заказ',
          p.closed ? 'Откройтесь, и клиенты смогут заказывать.' : 'Он появится здесь сам, со звуком.',
          p.closed ? `<button class="btn hot" data-a="shop" data-v="${esc(p.id)}">Открыться</button>` : '',
        )
  }${
    old.length
      ? markup`
    <details>
      <summary>Завершённые сегодня (${old.length})</summary>
      <div class="cards wide">${old.map(o => ticketCard(o)).join('')}</div>
    </details>
  `
      : ''
  }`;
};
// What is left to do before the first order
const ready = p => {
  const l = [
    [(p.items || []).length || p.kind === 'taxi', 'Добавьте меню или услуги', 'items'],
    [
      p.loc || ['call'].includes(p.mode) || p.kind === 'taxi',
      'Отметьте себя на карте, чтобы курьер нашёл дорогу',
      'me',
    ],
    [p.hours || p.kind === 'taxi', 'Укажите часы работы', 'me'],
    [!p.closed, 'Откройтесь для заказов', 'me'],
  ].filter(x => !x[0]);
  return l.length
    ? markup`
      <div class="todo">
        <b>До первого заказа осталось</b>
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
                ${d === UI.today() ? 'Сегодня' : esc(d.split('-').reverse().join('.'))}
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
    : empty('borsch', 'Броней нет', 'Гости выбирают стол в приложении, бронь появится здесь.');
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
      : empty(p.scene, 'Заказов пока нет', 'Новый заказ появится здесь сам, со звуком.'))
  );
};
const WORD = { food: 'Меню', shop: 'Товары' };
const itemsTab = p => {
  const q = (F.iq || '').trim().toLowerCase(),
    l = (p.items || []).filter(i => !q || (i.name + i.cat).toLowerCase().includes(q)),
    cats = [...new Set(l.map(i => i.cat || ''))];
  return markup`
    <div class="row sp" style="margin:14px 0">
      <h2>${WORD[p.kind] || 'Услуги'}</h2>
      <button class="btn hot" data-a="edit" data-v="${esc(p.id)}/">${ico('plus')}
        <span>Добавить</span>
      </button>
    </div>
    ${
      (p.items || []).length > 8
        ? markup`
      <div class="find" style="margin:0 0 14px;box-shadow:none;border:1.5px solid var(--line)">${ico('find')}
        <input id="f-iq" data-f="iq" data-live value="${esc(F.iq)}" placeholder="Найти блюдо" aria-label="Поиск" type="search">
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
                  <span>${i.hidden ? 'Нет' : 'Есть'}</span>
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
      '<p class="mute">Добавьте первую позицию: название, цену и фото. Клиенты увидят её сразу.</p>'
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
        <h2>Карточка</h2>
        <div class="cov">${pic(p, 'pic0')}</div>
        <label class="f">
          <span>Фото на обложку</span>
          <input type="file" accept="image/*" data-file="cover" data-id="${id}" id="f-cover">
        </label>${inp('p_name', 'Название')}${
          admin
            ? inp('p_phone', 'Телефон для входа и клиентов', { type: 'tel' })
            : `<div class="line"><span>Телефон</span><b>${esc(p.phone)}</b></div>`
        }${p.kind === 'taxi' ? '' : inp('p_tag', 'Чем занимаетесь') + inp('p_addr', 'Адрес') + inp('p_hours', 'Часы работы', { ph: '10:00–22:00' })}${area(
          'p_about',
          'О вас',
        )}${
          eat
            ? markup`
          <div class="two">${inp('p_fee', 'Доставка, ₴', { type: 'number' })}${inp('p_min', 'Минимальный заказ, ₴', { type: 'number' })}</div>
          <div class="two">
            ${inp('p_freeFrom', 'Бесплатная доставка от, ₴', { type: 'number' })}${inp('p_eta', 'Время доставки')}
          </div>
        `
            : ''
        }${
          p.kind === 'food'
            ? inp('p_tables', 'Столов в зале, до 8', { type: 'number', attr: 'min="0" max="8"' })
            : ''
        }${inp('p_pay', 'Реквизиты для перевода', { ph: 'Покажем клиенту после заказа' })}
        <button class="btn hot" data-a="save-p" data-v="${id}">Сохранить</button>
      </div>
      <div class="stack-v">
        <div class="box">
          <h3>Приём заказов</h3>
          <button class="sw ${p.closed ? '' : 'on'}" role="switch" aria-checked="${!p.closed}" data-a="shop" data-v="${id}">
            <i></i>
            <span>${p.closed ? 'Закрыто' : 'Открыто'}</span>
          </button>
        </div>
        ${
          p.kind === 'taxi'
            ? ''
            : markup`
          <div class="box">
            <h3>На карте</h3>
            ${p.loc ? Maps.box('loc' + p.id, [{ ...p.loc, i: 'home' }]) : '<p class="mute">Без точки курьер и клиент не увидят, куда ехать.</p>'}
            <button class="btn lite" data-a="loc" data-v="${id}">${ico('pin')}
              <span>${p.loc ? 'Передвинуть' : 'Указать место'}</span>
            </button>
          </div>
        `
        }${
          p.kind === 'food'
            ? markup`
          <div class="box">
            <h3>Меню на случай отключения света</h3>${area('p_light', 'По одному блюду в строке', 'Борщ - 125')}
            <button class="btn lite" data-a="light-save" data-v="${id}">Сохранить</button>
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
            <span>Язык</span>: ${LANGS[LANG]}
          </button>
          <button class="btn lite" data-a="out">Выйти</button>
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
        <h2>Тариф</h2>
        <div class="two">${inp('p_base', 'Посадка, ₴', {
          type: 'number',
        })}${inp('p_km', 'За километр, ₴', { type: 'number', attr: 'step="0.5"' })}
        </div>${inp('p_wait', 'Подача, минут', { type: 'number' })}
        <button class="btn hot" data-a="save-p" data-v="${esc(p.id)}">Сохранить</button>
      </div>
      <div class="box">
        <h3>Так увидит клиент</h3>
        ${[2, 5, 10].map(n => `<div class="line"><span>${n} км</span><b>${money(TK.ridePrice(p, n, 'eco'))}</b></div>`).join('')}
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
              <span class="tag ${d.online ? 'done' : ''}">${d.online ? 'На линии' : 'Не на линии'}</span>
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
        'Водителей пока нет',
        'Водитель выбирает вашу службу в заявке. После одобрения он появится здесь.',
      );
};
const cabinet = p => {
  const os = Store.orders().filter(o => o.pid === p.id),
    n = f => os.filter(o => o.status === 'new' && f(o)).length,
    eat = R === 'restaurant';
  const T = eat
    ? [
        ['orders', 'list', 'Заказы', n(o => o.mode !== 'table')],
        ['items', 'bag', WORD[p.kind]],
        ...(p.kind === 'food' ? [['tables', 'table', 'Столы', n(o => o.mode === 'table')]] : []),
        ['money', 'cash', 'Деньги'],
        ['me', 'user', 'Профиль'],
      ]
    : R === 'taxi'
      ? [
          ['orders', 'list', 'Поездки', n(() => 1)],
          ['team', 'people', 'Водители'],
          ['tariff', 'cash', 'Тариф'],
          ['me', 'user', 'Профиль'],
        ]
      : [
          ['orders', 'list', 'Заявки', n(() => 1)],
          ['items', 'bag', 'Услуги'],
          ['money', 'cash', 'Деньги'],
          ['me', 'user', 'Профиль'],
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
        <span>${p.closed ? 'Закрыто' : 'Открыто'}</span>
      </button>
    `,
  );
};

export { cabinet, ticketCard, tariff, firm, itemsTab };
