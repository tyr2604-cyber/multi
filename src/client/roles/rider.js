import { markup } from '../core/markup.js';
import { Store } from '../core/store.js';
import * as TK from '../../shared/rules.js';
import * as UI from '../core/ui.js';
import { F, S, esc, ico, inp, money } from '../core/ui.js';
import * as Maps from '../core/map.js';
import { follow, here, watch } from './geo.js';
import { APP, R, day0, digits, fill, install, kpi, notif, pinBox, shell } from './shell.js';
import { LANG, LANGS, trs } from '../core/i18n.js';
import * as SC from '../core/scenes.js';
import { moneyTab } from './money.js';

// Rides and deliveries: one large button per step
const mineNow = p => Store.orders().filter(o => o.courier === p.id && !TK.closed(o)),
  pay = o => (o.mode === 'ride' ? o.total : o.cfee || 0);
const km = (a, b) => (a?.lat && b?.lat ? TK.dist(a, b) : 0),
  kmt = n => (n ? `${String(n).replace('.', ',')} км` : '');
const cash = o =>
  o.paid
    ? '<b class="ok">Оплачено</b>'
    : o.pay === 'cash'
      ? `<span>Возьмите наличными</span> <b>${money(o.total)}</b>`
      : `<span>Клиент переводит</span> <b>${money(o.total)}</b>`;
const goal = o => {
  // Where to go now and what to press
  if (o.mode === 'ride')
    return {
      accepted: ['Заберите клиента', o.ride.from, 'Я на месте', 'arrived'],
      arrived: ['Ждите клиента', o.ride.from, 'Поехали', 'riding'],
      riding: ['Везите клиента', o.ride.to, 'Завершить', 'done'],
    }[o.status];
  return {
    cooking: ['Езжайте в ресторан', o.from, 'Еда готовится', ''],
    ready: ['Заберите заказ', o.from, 'Забрал, еду к клиенту', 'onway'],
    onway: ['Отвезите клиенту', o.to, 'Завершить', 'done'],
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
          <span class="tag">№ ${esc(o.num)}</span>
        </div>
        <p class="big">${esc(atShop ? shop.name : '') || ''}${atShop && addr ? ', ' : ''}${esc(addr) || (atShop ? '' : 'Адрес уточните по телефону')}</p>
        ${!atShop && !ride && o.to?.text && !o.addr.includes(o.to.text) ? `<p class="mute">${esc(o.to.text)}</p>` : ''}${o.note ? `<p class="note">${esc(o.note)}</p>` : ''}
        <div class="two">
          <a class="btn lite" href="${esc(Maps.nav(to, addr))}" target="_blank" rel="noopener">${ico('nav')}
            <span>Навигатор</span>
          </a>
          ${
            (atShop ? shop.phone : o.phone)
              ? markup`
            <a class="btn lite" href="tel:${esc(digits(atShop ? shop.phone : o.phone))}">${ico('phone')}
              <span>${atShop ? 'Ресторан' : esc(o.name)}</span>
            </a>
          `
              : '<span class="btn lite mute">Нет телефона</span>'
          }
        </div>${atShop && !ride ? UI.items(o) : ''}
        <div class="line">
          <span>${cash(o)}</span>
          <span class="mute">
            <span>Ваши</span> ${money(pay(o))}
          </span>
        </div>
        ${
          next
            ? markup`
          <button class="btn go" data-a="${due ? 'paydone' : 'next'}" data-v="${esc(o.id)}">
            ${due ? `<span><span>Получил</span> ${money(o.total)}, <span>завершить</span></span>` : btn}
          </button>
        `
            : `<p class="wait">${btn}${o.eta ? `, <span>готово в</span> ${UI.time(o.eta)}` : ''}</p>`
        }${['accepted', 'cooking', 'ready'].includes(o.status) ? `<button class="link" data-a="drop" data-v="${esc(o.id)}">Отказаться от заказа</button>` : ''}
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
        <span class="mute">${far ? `<span>до вас</span> ${kmt(far)}` : ''}</span>
      </div>
      ${
        o.mode === 'ride'
          ? markup`
        <p class="way2">
          <b class="mk a"></b>${esc(A.text) || 'Точка на карте'}
        </p>
        <p class="way2">
          <b class="mk b"></b>${esc(B.text) || 'Точка на карте'}
        </p>
        <p class="mute">${kmt(o.km)}, <span>${TK.CLASSES[o.ride.cls][0]}</span>, <span>${TK.PAY[o.pay]}</span></p>
      `
          : markup`
        <h3>${esc(o.pname)}</h3>
        <p class="mute">${esc(Store.partner(o.pid)?.addr)}</p>
        <p>${A && B ? `<span>везти</span> ${kmt(km(A, B))}, ` : ''}
          <span>
            ${o.status === 'ready' ? 'уже готов' : o.eta ? `${trs('готов в')} ${UI.time(o.eta)}` : 'готовится'}
          </span>
        </p>
      `
      }${o.demo ? '<span class="tag">Пример</span>' : ''}
      <button class="btn go" data-a="take" data-v="${esc(o.id)}">Беру</button>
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
            <button class="chip ${o === cur ? 'on' : ''}" data-a="set" data-v="cur:${esc(o.id)}">№ ${esc(o.num)}</button>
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
      <div class="pic">${SC.scene('city', 1)}</div>
      <h1>Вы не на линии</h1>
      <p class="mute">Заказы приходят, когда вы выйдете на линию.</p>
      <button class="btn go" data-a="onoff">Выйти на линию</button>
    </div>
  `
      : ''
  }${
    p.online && room
      ? free.length
        ? markup`
    <h2 class="sh">${cur ? 'Можно взять ещё' : 'Свободные заказы'}</h2>
    <div class="cards wide">${free.map(offer).join('')}</div>
  `
        : cur
          ? ''
          : markup`${Maps.box('idle', [here && { ...here, i: R === 'driver' ? 'car' : 'bike' }], { cls: 'big' })}
    <div class="idle">
      <i></i>
      <div>
        <b>Ищем заказы рядом</b>
        <p class="mute sm">Новый заказ придёт со звуком.</p>
      </div>
    </div>
    ${
      Store.pushIs()
        ? ''
        : markup`
      <button class="btn lite wide" data-a="push">${ico('bell')}
        <span>Присылать заказы, даже когда экран закрыт</span>
      </button>
    `
    }
  `
      : ''
  }${
    cur
      ? ''
      : kpi([
          [money(today.reduce((s, o) => s + pay(o), 0)), 'сегодня'],
          [today.length, R === 'driver' ? 'поездок' : 'доставок'],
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
              ${rv.length ? `★ ${(rv.reduce((s, x) => s + x.stars, 0) / rv.length).toFixed(1)} (${rv.length})` : 'Оценок пока нет'}
            </p>
          </div>
        </div>
        <div class="line">
          <span>Телефон</span>
          <b>${esc(p.phone)}</b>
        </div>
        ${
          R === 'driver'
            ? markup`${inp('p_car', 'Марка и модель')}
          <div class="two">${inp('p_color', 'Цвет')}${inp('p_plate', 'Номер машины')}</div>
        `
            : inp('p_move', 'На чём доставляете')
        }
        <button class="btn" data-a="save-p" data-v="${esc(p.id)}">Сохранить</button>
      </div>
      <div class="stack-v">${install()}${notif()}${pinBox()}
        <button class="btn lite" data-a="lang">
          <span>Язык</span>: ${LANGS[LANG]}
        </button>
        <button class="btn lite" data-a="out">Выйти</button>
      </div>
    </div>
  `;
};
const rider = p => {
  const t = S.tab || 'work',
    sw = markup`
      <button class="sw ${p.online ? 'on' : ''}" role="switch" aria-checked="${!!p.online}" data-a="onoff">
        <i></i>
        <span>${p.online ? 'На линии' : 'Не на линии'}</span>
      </button>
    `;
  return shell(
    APP[0],
    [
      ['work', 'nav', 'Работа', mineNow(p).length],
      ['money', 'cash', 'Заработок'],
      ['me', 'user', 'Профиль'],
    ],
    t === 'money' ? moneyTab(p) : t === 'me' ? selfTab(p) : work(p),
    sw,
  );
};

export { mineNow, pay, rider };
