import { markup } from '../core/markup.js';
import { S, empty, esc, ico, money, pic, views } from '../core/ui.js';
import { asleep, CATS, favs, live, rate, shell } from './shell.js';
import { cmpBlock, groups } from './home.js';

// Lists
const from = p => {
  const v = (p.items || []).filter(i => !i.hidden).map(i => +i.price);
  return v.length ? `<span>from</span> ${money(Math.min(...v))}` : '';
};
function card(p) {
  return markup`
    <article class="card" data-k="${esc(p.id)}">
      <button class="open" data-a="go" data-v="p-${esc(p.id)}" aria-label="${esc(p.name)}"></button>
      <button class="heart ${favs.has(p.id) ? 'on' : ''}" data-a="fav" data-v="${esc(p.id)}" aria-pressed="${favs.has(p.id)}" aria-label="Add to favourites">${ico('heart')}</button>${pic(
        p,
      )}${p.demo ? '<span class="lab">Example</span>' : p.top ? '<span class="lab ad">Ad</span>' : ''}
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
        ${p.closed || asleep(p) ? '<span class="tag rejected">Closed now</span>' : ''}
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
            <span>City</span>
          </button>
          <h1>${c.t}</h1>
          <p style="margin-top:6px">${c.d}</p>
        </div>
      </div>
      <div class="wrap">
        <div class="chips" style="margin-top:12px">
          ${key === 'food' ? `<button class="chip" data-a="go" data-v="compare">Compare prices</button>` : ''}
          <button class="chip ${S.group === 'fav' ? 'on' : ''}" data-a="group" data-v="fav">Favourites</button>
          ${tags.map(t => `<button class="chip ${S.group === t ? 'on' : ''}" data-a="group" data-v="${esc(t)}">${esc(t)}</button>`).join('')}
        </div>
        ${l.length ? `<div class="cards">${l.map(card).join('')}</div>` : empty(c.sc, 'Nothing here yet', 'Tap the heart on a card and the place will appear in favourites.', `<button class="btn" data-a="group" data-v="${esc(S.group)}">Show all</button>`)}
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
            <span>Food and groceries</span>
          </button>
          <h1>Price comparison</h1>
          <p style="margin-top:6px">The same dishes in different restaurants. The lowest price is on top.</p>
        </div>
      </div>
      <div class="wrap">
        <div class="cards" style="margin-top:20px">
          ${groups().map(cmpBlock).join('') || '<p class="mute">The comparison appears when two restaurants add the same dish.</p>'}
        </div>
      </div>
    `,
  );

export { card };
