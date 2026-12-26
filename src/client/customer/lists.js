import { markup } from '../core/markup.js';
import { S, empty, esc, ico, money, pic, views } from '../core/ui.js';
import { asleep, CATS, favs, live, rate, shell } from './shell.js';
import { cmpBlock, groups } from './home.js';

// Lists
const from = p => {
  const v = (p.items || []).filter(i => !i.hidden).map(i => +i.price);
  return v.length ? `<span>от</span> ${money(Math.min(...v))}` : '';
};
function card(p) {
  return markup`
    <article class="card" data-k="${esc(p.id)}">
      <button class="open" data-a="go" data-v="p-${esc(p.id)}" aria-label="${esc(p.name)}"></button>
      <button class="heart ${favs.has(p.id) ? 'on' : ''}" data-a="fav" data-v="${esc(p.id)}" aria-pressed="${favs.has(p.id)}" aria-label="В избранное">${ico('heart')}</button>${pic(
        p,
      )}${p.demo ? '<span class="lab">Пример</span>' : p.top ? '<span class="lab ad">Реклама</span>' : ''}
      <div class="in">
        <div class="row sp">
          <h3>${esc(p.name)}</h3>
          <span class="sm">${rate(p)}</span>
        </div>
        <p class="mute sm">${esc(p.tag)}</p>
        <div class="row sp sm">
          <span>${p.eta ? esc(p.eta) : esc(p.hours)}</span>
          <b>${from(p)}</b>
        </div>
        ${p.closed || asleep(p) ? '<span class="tag rejected">Сейчас закрыто</span>' : ''}
      </div>
    </article>
  `;
}
const cat = key => () => {
  const c = CATS[key],
    all = live(c.kinds),
    tags = [...new Set(all.map(p => p.tag))];
  const l = all
    .filter(p => !S.group || (S.group === 'fav' ? favs.has(p.id) : p.tag === S.group))
    .sort((a, b) => !!a.closed - !!b.closed || !!b.top - !!a.top || favs.has(b.id) - favs.has(a.id));
  return shell(
    'client',
    markup`
      <div class="head" style="background:${c.bg}">
        <div class="wrap">
          <button class="back" data-a="go" data-v="client">${ico('back')}
            <span>Город</span>
          </button>
          <h1>${c.t}</h1>
          <p style="margin-top:6px">${c.d}</p>
        </div>
      </div>
      <div class="wrap">
        <div class="chips" style="margin-top:12px">
          ${key === 'food' ? `<button class="chip" data-a="go" data-v="compare">Сравнить цены</button>` : ''}
          <button class="chip ${S.group === 'fav' ? 'on' : ''}" data-a="group" data-v="fav">Избранное</button>
          ${tags.map(t => `<button class="chip ${S.group === t ? 'on' : ''}" data-a="group" data-v="${esc(t)}">${esc(t)}</button>`).join('')}
        </div>
        ${l.length ? `<div class="cards">${l.map(card).join('')}</div>` : empty(c.sc, 'Здесь пока пусто', 'Нажмите сердечко на карточке, и заведение появится в избранном.', `<button class="btn" data-a="group" data-v="${esc(S.group)}">Показать все</button>`)}
      </div>
    `,
  );
};
for (const k in CATS) views[k] = cat(k);
views.compare = () =>
  shell(
    'client',
    markup`
      <div class="head" style="background:#ffcf1a">
        <div class="wrap">
          <button class="back" data-a="go" data-v="food">${ico('back')}
            <span>Еда и продукты</span>
          </button>
          <h1>Сравнение цен</h1>
          <p style="margin-top:6px">Одинаковые блюда в разных ресторанах. Самая низкая цена сверху.</p>
        </div>
      </div>
      <div class="wrap">
        <div class="cards" style="margin-top:20px">
          ${groups().map(cmpBlock).join('') || '<p class="mute">Сравнение появится, когда одно блюдо добавят два ресторана.</p>'}
        </div>
      </div>
    `,
  );

export { card };
