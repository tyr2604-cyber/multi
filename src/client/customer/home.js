import { markup } from '../core/markup.js';
import { active, hits, installBox, live, shell } from './shell.js';
import { F, esc, ico, money, views, pic } from '../core/ui.js';
import { Store } from '../core/store.js';
import * as PH from '../core/photos.js';
import * as TK from '../../shared/rules.js';
import { card } from './lists.js';

// Main screen
const groups = () => {
  const g = {};
  live(['food', 'shop']).forEach(p =>
    (p.items || []).forEach(i => {
      if (!i.hidden && i.group && !p.closed) (g[i.group] ??= []).push({ p, i });
    }),
  );
  return Object.entries(g)
    .filter(([, l]) => new Set(l.map(x => x.p.id)).size > 1)
    .map(([k, l]) => [k, l.sort((a, b) => a.i.price - b.i.price)]);
};
const cmpBlock = ([g, l]) =>
  markup`
    <div class="box">
      <h3>${esc(g)}</h3>
      <div class="cmp">
        ${l
          .map(
            (x, n) => markup`
          <button class="${n ? '' : 'min'}" data-a="go" data-v="p-${esc(x.p.id)}">
            <b>${esc(x.p.name)}</b>
            <small>
              <span>Доставка</span> ${money(x.p.fee)}, <span>${esc(x.p.eta)}</span>
            </small>
            <span class="price">${money(x.i.price)}</span>
          </button>
        `,
          )
          .join('')}
      </div>
    </div>
  `;
const found = () => {
  const q = F.q?.trim().toLowerCase();
  if (!q) return null;
  const hit = s =>
    String(s || '')
      .toLowerCase()
      .includes(q);
  return Store.partners()
    .filter(p => !p.blocked && !['courier', 'driver'].includes(p.kind))
    .flatMap(p => {
      const its = (p.items || []).filter(
        i => !i.hidden && (hit(i.name) || hit(i.group) || hit(i.desc) || hit(globalThis.trs?.(i.name))),
      );
      return its.length ? its.map(i => ({ p, i })) : hit(p.name) || hit(p.tag) ? [{ p }] : [];
    })
    .sort((a, b) => (a.i?.price || 0) - (b.i?.price || 0));
};
views.client = () => {
  const f = found(),
    a = active()[0],
    c = Store.conf();
  return shell(
    'client',
    markup`
      <section class="hero">
        <div class="wrap">
          <h1>${esc(c.title)}</h1>
          <div class="find">${ico('find')}
            <input id="f-q" data-f="q" data-live value="${esc(F.q)}" placeholder="Борщ, пицца, эвакуатор…" aria-label="Поиск" type="search">
          </div>
        </div>
        <div class="pic">${PH.show(['city', 'market', 'boat', 'concert'])}</div>
      </section>
      <div class="wrap">
        ${
          f
            ? markup`
          <section class="sec">
            <h2>Нашли: ${f.length}</h2>
            <div class="cmp" style="margin-top:14px">
              ${
                f
                  .slice(0, 30)
                  .map(
                    x =>
                      markup`
                <button data-a="go" data-v="${x.p.kind === 'taxi' ? 'taxi' : 'p-' + esc(x.p.id)}">
                  <b>${esc(x.i?.name || x.p.name)}</b>
                  <small>${esc(x.i ? x.p.name : x.p.tag)}</small>${x.i ? `<span class="price">${money(x.i.price)}</span>` : ''}
                </button>
              `,
                  )
                  .join('') || '<p class="mute">Ничего не нашли. Попробуйте другое слово.</p>'
              }
            </div>
          </section>
        `
            : markup`${
                a
                  ? markup`
            <button class="live" data-a="go" data-v="o-${esc(a.id)}">
              <span class="pic">
                ${PH.scene(a.kind === 'taxi' ? 'taxi' : Store.partner(a.pid)?.scene || 'taxi')}
              </span>
              <span class="grow">
                <b>${TK.STATUS[a.status]}</b>
                <br>
                <span class="sm">${esc(a.pname)}, № ${esc(a.num)}</span>
              </span>${money(a.total)}
            </button>
          `
                  : ''
              }
          <div class="tiles">
            ${[
              ['food', 'Еда', 'доставка и столы', 'burger', 1],
              ['taxi', 'Такси', 'цена до вызова', 'taxi', 1],
              ['auto', 'Авто', 'ремонт и помощь', 'lift'],
              ['help', 'Дом', 'мастера', 'drill'],
              ['leisure', 'Отдых', 'всё в городе', 'bowling'],
              ['services', 'Услуги', 'цветы, посылки', 'flowers'],
              ['light', 'Нет света', 'телефоны и простая еда', 'volt', 2],
            ]
              .map(
                ([r, t, d, sc, big]) =>
                  markup`
              <button class="tile ${big ? (big > 1 ? 'big full' : 'big') : ''}" data-a="go" data-v="${r}">${PH.scene(big > 1 ? 'night' : sc)}
                <span>${t}
                  <small>${d}</small>
                </span>
              </button>
            `,
              )
              .join('')}
          </div>${installBox()}${hits()}
          <section class="sec">
            <div class="row sp">
              <h2>Рестораны</h2>
              <button class="btn lite small" data-a="go" data-v="food">Все рестораны</button>
            </div>
            <div class="cards">${live(['food']).slice(0, 4).map(card).join('')}</div>
          </section>
          <section class="sec">
            <div class="row sp">
              <h2>Где дешевле</h2>
              <button class="btn lite small" data-a="go" data-v="compare">Сравнить все цены</button>
            </div>
            <div class="cards">${groups().slice(0, 3).map(cmpBlock).join('')}</div>
          </section>
          <section class="sec">
            <h2>Куда сходить</h2>
            <div class="rail">
              ${live(['fun'])
                .map(
                  p => markup`
                <button class="shot" data-a="go" data-v="p-${esc(p.id)}">
                  ${pic(p, 'ph')}
                  <b>${esc(p.tag)}</b>
                </button>
              `,
                )
                .join('')}
            </div>
          </section>
          <section class="sec">
            <div class="row sp">
              <h2>На выходные</h2>
              <button class="btn lite small" data-a="go" data-v="leisure">Весь отдых</button>
            </div>
            <div class="cards">${live(['fun']).slice(0, 3).map(card).join('')}</div>
          </section>
        `
        }
      </div>
      <footer class="foot">
        <div class="wrap">
          <h3>Работайте с нами</h3>
          <div class="g">
            ${[
              ['restaurant', 'Рестораны и магазины'],
              ['courier', 'Курьеры'],
              ['driver', 'Водители такси'],
              ['taxi', 'Службы такси'],
              ['partner', 'Сервисы, мастера и отдых'],
              ['admin', 'Администратор'],
            ]
              .map(([r, t]) => `<a href="/${r}/">${t}</a>`)
              .join('')}
          </div>
          <p class="sm" style="opacity:.8;margin-top:16px">
            ${c.demo ? 'Карточки с меткой «Пример» показывают, как всё будет выглядеть. Заказы по ним никто не выполнит.' : ''}
          </p>
        </div>
      </footer>
    `,
  );
};

export { groups, cmpBlock };
