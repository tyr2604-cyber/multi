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
  driver: 'права, техпаспорт, страховку и саму машину',
  courier: 'документ и телефон',
  food: 'адрес, меню и санитарные документы',
  shop: 'адрес и ассортимент',
  taxi: 'регистрацию и страховку машин',
};
const who1 = p =>
  `${K[p.kind].one}${p.car ? `, ${esc(p.color)} ${esc(p.car)}, ${esc(p.plate)}` : p.move ? `, ${esc(p.move)}` : ''}`;
views.admin = () => {
  if (!Store.D.ver)
    return shell(APP[0], [], empty('quest', 'Подключаемся…', 'Если экран не меняется, проверьте интернет.'));
  if (!Store.ses)
    return shell(
      APP[0],
      [],
      Store.D.setup
        ? markup`
          <form class="login">
            <div class="pic">${PH.scene('office')}</div>
            <h1>Первый вход</h1>
            <p>Введите одноразовый код и придумайте свой PIN. Код сработает только один раз.</p>
            ${inp('code', 'Одноразовый код', { attr: 'autocomplete="off" autocapitalize="characters"' })}${pinf('pin', 'Ваш PIN, 6 цифр')}
            <button class="btn hot wide" type="submit" data-a="setup">Создать администратора</button>
          </form>
        `
        : markup`
          <form class="login">
            <div class="pic">${PH.scene('office')}</div>
            <h1>Вход</h1>${pinf('pin', 'PIN, 6 цифр')}
            <button class="btn hot wide" type="submit" data-a="alogin">Войти</button>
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
          [c.center, 'Укажите город, чтобы карта и поиск адресов заработали', 'city'],
          [
            all.some(p => ['food', 'shop'].includes(p.kind) && !p.demo && p.phone),
            'Выдайте доступ ресторану gut11: нужен его телефон',
            'gut',
          ],
          [all.some(p => p.kind === 'courier'), 'Пригласите первого курьера: отправьте ему ссылку', 'links'],
          [Store.pushIs(), 'Включите уведомления о заявках и заказах', 'push'],
        ].filter(x => !x[0]);
      return markup`${
        todo.length
          ? markup`
          <div class="todo">
            <b>Начните с этого</b>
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
                <span>Новые заявки:</span> ${wait.length}
              </b>
              <br>
              <span class="sm">Люди ждут вашего решения</span>
            </span>
          </button>
        `
          : ''
      }${
        late.length
          ? markup`
          <div class="box alarm">
            <h3>Ждут ответа больше 5 минут</h3>
            ${late
              .slice(0, 6)
              .map(
                o =>
                  markup`
              <div class="line">
                <span>№ ${esc(o.num)}, ${esc(o.pname)}</span>
                ${tel(Store.partner(o.pid)?.phone) || '<span class="mute">нет телефона</span>'}
              </div>
            `,
              )
              .join('')}
          </div>
        `
          : ''
      }${kpi([
        [td.length, 'заказов сегодня'],
        [live.length, 'сейчас в работе'],
        [money(dn.reduce((s, o) => s + TK.base(o), 0)), 'оборот сегодня'],
        [money(all.reduce((s, p) => s + owes(p), 0)), 'комиссия к получению'],
      ])}
        <h2 class="sh">Сейчас на линии: ${on.length}</h2>
        ${Maps.box('team', on.map(p => Store.D.pos[p.id] && { lat: Store.D.pos[p.id].lat, lng: Store.D.pos[p.id].lng, i: p.kind === 'driver' ? 'car' : 'bike', id: p.id, t: p.name }).filter(Boolean), { cls: 'big' })}
      `;
    },
    apps: () =>
      (wait.length
        ? ''
        : empty(
            'quest',
            'Новых заявок нет',
            'Отправьте людям ссылки, и заявки появятся здесь.',
            '<button class="btn" data-a="todo" data-v="links">Показать ссылки</button>',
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
                  ${{ pending: 'Ждёт решения', approved: 'Одобрена', rejected: 'Отклонена' }[a.status]}
                </span>
              </div>
              <p>${who1(a)}</p>
              ${a.co ? `<p><span>Служба:</span> ${esc(Store.partner(a.co)?.name)}</p>` : ''}${a.addr ? `<p>${esc(a.addr)}</p>` : ''}${a.about ? `<p class="mute">${esc(a.about)}</p>` : ''}
              <div class="row sp">${tel(a.phone)}
                <span class="mute sm">${UI.when(a.ts)}</span>
              </div>
              ${
                a.status === 'pending'
                  ? markup`${CHECK[a.kind] ? `<p class="note"><span>Проверьте</span> <span>${CHECK[a.kind]}</span></p>` : ''}
                <div class="two">
                  <button class="btn go" data-a="yes" data-v="${esc(a.id)}">Допустить</button>
                  <button class="btn lite" data-a="no" data-v="${esc(a.id)}">Отклонить</button>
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
          <input id="f-wq" data-f="wq" data-live value="${esc(F.wq)}" placeholder="Имя или телефон" aria-label="Поиск" type="search">
        </div>
        <div class="chips" style="margin-top:8px">
          ${[['real', 'Настоящие'], ...Object.keys(K).map(x => [x, K[x].many]), ['demo', 'Примеры']].map(([x, n]) => `<button class="chip ${k === x ? 'on' : ''}" data-a="set" data-v="ak:${x}">${n}</button>`).join('')}
        </div>
        ${
          l.length
            ? markup`
          <div class="cmp">
            ${l
              .map(
                p => markup`
              <button data-a="aopen" data-v="${esc(p.id)}">
                <b>${esc(p.name)}${p.demo ? ' <span class="tag">Пример</span>' : ''}</b>
                <small>${who1(p)}${p.phone && !p.demo ? ', ' + esc(p.phone) : ''}</small>
                <span class="tag ${p.blocked ? 'rejected' : p.online ? 'done' : ''}">
                  ${p.blocked ? 'Закрыт доступ' : p.online ? 'На линии' : p.closed ? 'Закрыто' : 'Работает'}
                </span>
              </button>
            `,
              )
              .join('')}
          </div>
        `
            : '<p class="mute">Никого не нашли.</p>'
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
            ['live', 'В работе'],
            ['delivery', 'Доставка'],
            ['table', 'Столы'],
            ['taxi', 'Такси'],
            ['done', 'Завершённые'],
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
            : empty('shop', 'Заказов здесь нет', 'Они появятся сразу, как их сделают.')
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
        [money(l.reduce((s, x) => s + x[1], 0)), 'к получению'],
        [money(m.filter(o => o.ts > day0() - 6 * D).reduce((s, o) => s + TK.base(o), 0)), 'оборот за 7 дней'],
        [money(m.length ? m.reduce((s, o) => s + o.total, 0) / m.length : 0), 'средний чек'],
        [
          `${(() => {
            const c = {};
            m.forEach(o => (c[o.phone] = (c[o.phone] || 0) + 1));
            const v = Object.values(c);
            return v.length ? Math.round((v.filter(n => n > 1).length / v.length) * 100) : 0;
          })()}%`,
          'клиентов вернулось',
        ],
      ])}
        <h2 class="sh">Кто должен комиссию</h2>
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
                <button class="btn small" data-a="settle" data-v="${esc(p.id)}">Получено</button>
              </div>
            `,
              )
              .join('')}
          </div>
        `
            : '<p class="mute">Долгов нет. Комиссия появится после первых завершённых заказов.</p>'
        }
        <button class="btn lite" data-a="csv" style="margin-top:20px">Скачать заказы для бухгалтера</button>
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
              <h2>Ссылки для людей</h2>
              ${[
                ['', 'Клиенты'],
                ['courier/', 'Курьеры'],
                ['driver/', 'Водители'],
                ['restaurant/', 'Рестораны и магазины'],
                ['taxi/', 'Службы такси'],
                ['partner/', 'Сервисы, мастера, отдых'],
              ]
                .map(
                  ([u, n]) =>
                    markup`
                <div class="line">
                  <span>${n}
                    <br>
                    <span class="sm mute">${esc(location.host)}/${u}</span>
                  </span>
                  <button class="btn lite small" data-a="copy" data-v="${u}">Копировать</button>
                </div>
              `,
                )
                .join('')}
            </div>
            <div class="box">
              <h2>Город</h2>
              <p>${c.center ? `<b>${esc(c.city)}</b>` : 'Не указан'}</p>
              <button class="btn ${c.center ? 'lite' : 'hot'}" data-a="city">${c.center ? 'Изменить' : 'Выбрать город'}</button>
            </div>
          </div>
          <div class="stack-v">
            <div class="box">
              <h2>Условия</h2>${inp(
                'ctitle',
                'Заголовок главного экрана',
              )}${inp('cfee', 'Комиссия по умолчанию, %', { type: 'number', attr: 'min="0" max="50"' })}
              <button class="btn hot" data-a="conf">Сохранить</button>
            </div>
            <div class="box">
              <h3>Примеры заведений</h3>
              <p class="mute">Помогают показать приложение. Перед запуском для людей выключите.</p>
              <button class="sw ${c.demo ? 'on' : ''}" role="switch" aria-checked="${!!c.demo}" data-a="demo">
                <i></i>
                <span>${c.demo ? 'Показываем' : 'Скрыты'}</span>
              </button>
            </div>${install()}${notif()}${pinBox()}
            <button class="btn lite" data-a="lang">
              <span>Язык</span>: ${LANGS[LANG]}
            </button>
            <button class="btn lite" data-a="out">Выйти</button>
          </div>
        </div>
      `;
    },
  };
  return shell(
    c.city ? esc(c.city) : APP[0],
    [
      ['day', 'home', 'Сегодня', late.length],
      ['apps', 'bell', 'Заявки', wait.length],
      ['who', 'people', 'Люди'],
      ['all', 'list', 'Заказы'],
      ['money', 'cash', 'Деньги'],
      ['set', 'gear', 'Ещё'],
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
      <span>Все люди</span>
    </button>
    <div class="box">
      <div class="row sp">
        <h2>${esc(p.name)}</h2>
        <span class="tag ${p.blocked ? 'rejected' : 'done'}">${p.blocked ? 'Доступ закрыт' : 'Доступ открыт'}</span>
      </div>
      <p>${who1(p)}</p>
      <div class="row">
        <button class="btn small" data-a="access" data-v="${id}">Выдать новый PIN</button>
        <button class="btn lite small" data-a="block" data-v="${id}">${p.blocked ? 'Открыть доступ' : 'Закрыть доступ'}</button>
        ${
          rid
            ? ''
            : markup`
          <button class="btn lite small" data-a="top" data-v="${id}">${p.top ? 'Убрать из рекламы' : 'Поднять наверх как рекламу'}</button>
        `
        }
      </div>
      <div class="row" style="align-items:end">
        <div class="grow">
          ${inp('p_rate', `Своя комиссия, %`, { type: 'number', ph: String(Store.conf().fee) })}
        </div>
        <button class="btn lite" data-a="rate" data-v="${id}">Сохранить</button>
      </div>
    </div>
    ${
      rid
        ? markup`
      <div class="box" style="margin-top:14px">${inp('p_name', 'Имя')}${inp('p_phone', 'Телефон', {
        type: 'tel',
      })}${p.kind === 'driver' ? `${inp('p_car', 'Машина')}<div class="two">${inp('p_color', 'Цвет')}${inp('p_plate', 'Номер машины')}</div>` : inp('p_move', 'На чём доставляет')}
        <button class="btn hot" data-a="save-p" data-v="${id}">Сохранить</button>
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
    need(F.code?.trim(), 'Введите код', 'code');
    need(/^\d{6}$/.test(F.pin || ''), 'PIN состоит из 6 цифр', 'pin');
    await Store.setup({ code: F.code, pin: F.pin });
    F.pin = F.code = '';
    toast('Готово. Теперь выберите город.');
  },
  alogin: async () => {
    need(/^\d{6}$/.test(F.pin || ''), 'Введите 6 цифр', 'pin');
    await Store.login({ route: 'admin', pin: F.pin });
    F.pin = '';
  },
  todo: v => {
    if (v === 'city') return acts.city();
    if (v === 'gut') {
      S.tab = 'who';
      return acts.access('gut11');
    }
    S.tab = 'set';
    setTimeout(() => document.getElementById('links')?.scrollIntoView(), 80);
  },
  city: () =>
    Maps.choose(
      'Ваш город',
      Store.conf().center,
      p => Store.write('conf', 'main', { city: p.text.split(',')[0], center: p }),
      true,
    ),
  yes: async id => {
    await Store.post('decide', { id, ok: true });
    toast('Доступ открыт, человек уже может войти');
  },
  no: id => {
    F.why = '';
    open(
      () =>
        markup`
          <h2>Отклонить заявку</h2>
          ${area('why', 'Причина, её увидит человек', 'Например, нужны документы на машину')}
          <button class="btn hot" data-a="no2" data-v="${esc(id)}">Отклонить</button>
          <button class="btn lite" data-a="shut">Закрыть</button>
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
            <span>Доступ для</span> ${esc(p.name)}
          </h2>
          ${inp('xphone', 'Телефон партнёра', { type: 'tel', ph: '+380' })}
          <p class="pinbig">${esc(F.xpin)}</p>
          <p class="mute">Передайте PIN лично или по телефону. Человек сможет сменить его в профиле. Старый PIN перестанет работать.</p>
          <button class="btn hot" data-a="access2" data-v="${esc(id)}">Сохранить доступ</button>
          <button class="btn lite" data-a="shut">Закрыть</button>
        `,
    );
  },
  access2: async id => {
    need(String(F.xphone).replace(/\D/g, '').length >= 9, 'Проверьте номер телефона', 'xphone');
    await Store.post('pin', { id, pin: F.xpin, phone: F.xphone });
    S.sheet = null;
    F._p = '';
    toast('Доступ сохранён');
  },
  block: id => Store.write('partners', id, { blocked: !Store.partner(id).blocked }),
  top: id => Store.write('partners', id, { top: !Store.partner(id).top }),
  rate: async id => {
    await Store.write('partners', id, { rate: F.p_rate });
    toast('Сохранено');
  },
  settle: id =>
    open(
      () =>
        markup`
          <h2>Комиссия получена?</h2>
          <p>Долг ${esc(Store.partner(id).name)} обнулится, новый отсчёт начнётся с этой минуты.</p>
          <button class="btn hot" data-a="settle2" data-v="${esc(id)}">Да, получена</button>
          <button class="btn lite" data-a="shut">Нет</button>
        `,
    ),
  settle2: async id => {
    S.sheet = null;
    await Store.write('partners', id, { settled: true });
  },
  copy: async u => {
    try {
      await navigator.clipboard.writeText(location.origin + '/' + u);
      toast('Ссылка скопирована');
    } catch {
      toast(location.origin + '/' + u);
    }
  },
  conf: async () => {
    const fee = +F.cfee;
    need(fee >= 0 && fee <= 50, 'Комиссия от 0 до 50%', 'cfee');
    await Store.write('conf', 'main', { title: F.ctitle, fee });
    toast('Сохранено');
  },
  demo: () => Store.write('conf', 'main', { demo: !Store.conf().demo }),
});
