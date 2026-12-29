import { markup } from '../core/markup.js';
import { F, S, acts, art, empty, esc, go, ico, money, open, phoneOr, pic, toast, views } from '../core/ui.js';
import { Store } from '../core/store.js';
import { asleep, cart, catOf, count, favs, rate, saveCart, shell } from './shell.js';
import * as SC from '../core/sound.js';

// Partner page
const stepper = (id, n) =>
  n
    ? markup`
      <span class="stp">
        <button data-a="less" data-v="${esc(id)}" aria-label="Less">−</button>
        <b class="num">${n}</b>
        <button data-a="more" data-v="${esc(id)}" aria-label="More">+</button>
      </span>
    `
    : `<button class="btn small" data-a="more" data-v="${esc(id)}">Add</button>`;
views.partner = r => {
  const p = Store.partner(r.slice(2));
  if (!p || p.blocked || ['courier', 'driver'].includes(p.kind))
    return shell(
      'client',
      markup`
        <div class="wrap">
          ${empty('quest', 'Partner not found', 'They may no longer work with the app.', '<button class="btn" data-a="go" data-v="client">Main screen</button>')}
        </div>
      `,
    );
  if (p.kind === 'taxi') return views.taxi();
  const eat = ['food', 'shop'].includes(p.kind),
    its = (p.items || []).filter(i => !i.hidden),
    cats = [...new Set(its.map(i => i.cat || ''))],
    revs = Store.reviews(p.id),
    here = cart.pid === p.id;
  return shell(
    'client',
    markup`
      <div class="wrap">
        <div class="phero">
          <div class="pic">${pic(p, 'pic0')}${
            p.sound
              ? markup`
              <button class="snd" data-a="snd" data-v="${esc(p.sound)}">${ico('snd')}
                <span>
                  ${S.snd ? 'Turn sound off' : p.sound === 'fire' ? 'Listen to the fire' : 'Listen to the water'}
                </span>
              </button>
            `
              : ''
          }
          </div>
          <div class="info">
            <button class="back" data-a="go" data-v="${catOf(p.kind)}">${ico('back')}
              <span>Back</span>
            </button>
            <h1>${esc(p.name)}</h1>
            <p>
              <span>${esc(p.tag)}</span>. ${rate(p)}
            </p>
            <p>${esc(p.about)}</p>
            ${
              p.addr || p.hours
                ? `<p class="mute"><span>${esc(p.addr)}</span>${p.addr && p.hours ? ', ' : ''}<span>${esc(p.hours)}</span></p>`
                : ''
            }${
              eat
                ? markup`
              <p class="mute">
                <span>Delivery</span> ${money(p.fee)}, <span>${esc(p.eta)}</span>. ${
                  +p.min ? `<span>Order</span> <span>from</span> ${money(p.min)}` : ''
                }${+p.freeFrom ? ` <span>Free from</span> ${money(p.freeFrom)}` : ''}
              </p>
            `
                : ''
            }
            <div class="row">${phoneOr(p)}</div>
            <div class="row">
              ${
                p.tables
                  ? markup`
                <button class="btn" data-a="table" data-v="${esc(p.id)}">${ico('table')}
                  <span>Book a table</span>
                </button>
              `
                  : ''
              }
              <button class="btn lite" data-a="fav" data-v="${esc(p.id)}">${ico('heart')}
                <span>${favs.has(p.id) ? 'In favourites' : 'Add to favourites'}</span>
              </button>
            </div>
          </div>
        </div>
        ${
          asleep(p)
            ? '<p class="warn" style="margin-top:18px">Closed now. You can view the menu and book a table in advance.</p>'
            : ''
        }${
          p.demo
            ? '<p class="warn" style="margin-top:18px">This is an example business. You can try placing an order, but nobody will fulfil it.</p>'
            : ''
        }${p.closed ? '<p class="box" style="margin-top:18px">Closed now. You can view the menu and order once it opens.</p>' : ''}
        ${
          p.get
            ? markup`
          <section class="sec">
            <h2 style="margin-bottom:14px">What you get</h2>
            <ul class="get">
              ${p.get.map(g => `<li>${ico('check')}<span>${esc(g)}</span></li>`).join('')}
            </ul>
          </section>
        `
            : ''
        }
        <section class="sec">
          <h2 style="margin-bottom:14px">${eat ? 'Menu' : 'Services and prices'}</h2>${eat && its.some(i => !i.photo) ? '<p class="il mute">Some photos are examples; the dish may look different.</p>' : ''}
          ${
            its.length
              ? `${
                  cats.length > 1
                    ? markup`
            <div class="chips catn">
              ${cats.map((c, n) => `<button class="chip" data-a="jump" data-v="cat${n}">${esc(c)}</button>`).join('')}
            </div>
          `
                    : ''
                }${cats
                  .map(
                    (c, n) =>
                      markup`${c ? `<h3 class="cath" id="cat${n}">${esc(c)}</h3>` : ''}
            <div class="menu">
              ${its
                .filter(i => (i.cat || '') === c)
                .map(
                  i =>
                    markup`
                <div class="it ${eat || i.photo ? '' : 'no'}" data-k="${esc(i.id)}">
                  ${
                    eat
                      ? markup`
                    <button class="artb" data-a="dish" data-v="${esc(p.id)}/${esc(i.id)}" aria-label="${esc(i.name)}">${art(i)}</button>
                  `
                      : i.photo
                        ? art(i)
                        : ''
                  }
                  <div>
                    <h3>${esc(i.name)}</h3>
                    <p>${esc(i.desc)}</p>
                    <div class="row sp">
                      <span class="price">${money(
                        i.price,
                      )}${i.unit ? ` <span class="sm mute">/ <span>${esc(i.unit)}</span></span>` : ''}
                      </span>
                      ${
                        p.closed || asleep(p)
                          ? ''
                          : eat
                            ? stepper(p.id + '/' + i.id, here ? cart.n[i.id] || 0 : 0)
                            : markup`
                        <button class="btn small" data-a="book" data-v="${esc(p.id)}/${esc(i.id)}">${p.mode === 'call' ? 'Call out' : 'Book'}</button>
                      `
                      }
                    </div>
                  </div>
                </div>
              `,
                )
                .join('')}
            </div>
          `,
                  )
                  .join('')}`
              : '<p class="mute">The partner is still filling in the list.</p>'
          }
        </section>
        <section class="sec">
          <h2 style="margin-bottom:14px">Reviews</h2>
          ${
            revs.length
              ? markup`
            <div class="list">
              ${revs
                .slice(0, 20)
                .map(
                  v =>
                    markup`
                <div class="box">
                  <b>${'★'.repeat(+v.stars || 0)}</b>
                  <p>${esc(v.text) || 'No comment'}</p>
                  <p class="mute sm">${esc(v.name)}</p>
                </div>
              `,
                )
                .join('')}
            </div>
          `
              : '<p class="mute">You can leave a review after a completed order.</p>'
          }
        </section>
      </div>
      ${eat && here && count() ? `<button class="btn hot bar" data-a="go" data-v="cart"><span>Add to cart</span> ${money(sum())}</button>` : ''}
    `,
  );
};
const lines = () => {
  const p = Store.partner(cart.pid);
  return p
    ? (p.items || []).filter(i => cart.n[i.id] && !i.hidden).map(i => ({ ...i, n: cart.n[i.id] }))
    : [];
};
const sum = () => lines().reduce((s, i) => s + i.price * i.n, 0);

Object.assign(acts, {
  fav: id => {
    favs.has(id) ? favs.delete(id) : favs.add(id);
    Store.ls.set('favs', [...favs]);
    toast(
      favs.has(id)
        ? 'Added to favourites. The phone number is saved for offline use.'
        : 'Removed from favourites',
    );
  },
  jump: v =>
    document.getElementById(v)?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    }),
  snd: k => {
    S.snd = SC.sound(k);
  },
  more: v => {
    const [pid, i] = v.split('/');
    if (cart.pid !== pid && count()) {
      open(
        () =>
          markup`
            <h2>Your cart has items from another place</h2>
            <p>One order comes from one place. Clear the cart and start again?</p>
            <button class="btn hot" data-a="swapc" data-v="${esc(v)}">Start a new order</button>
            <button class="btn lite" data-a="shut">Leave as is</button>
          `,
      );
      return;
    }
    if (cart.pid !== pid) cart.n = {};
    cart.pid = pid;
    cart.n[i] = Math.min(30, (cart.n[i] || 0) + 1);
    saveCart();
  },
  less: v => {
    const i = v.split('/')[1];
    if (--cart.n[i] <= 0) delete cart.n[i];
    saveCart();
  },
  swapc: v => {
    cart.n = {};
    cart.pid = '';
    S.sheet = null;
    return acts.more(v);
  },
  table: id => {
    if (cart.pid !== id) {
      cart.pid = id;
      cart.n = {};
      saveCart();
    }
    F.mode = 'table';
    go('cart');
  },
  seat: n => {
    F.table = n;
  },
});

export { lines, stepper, sum };
