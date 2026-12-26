/* Interface core: routes, careful repainting, forms, actions, shared blocks. */
import { inapp, os, standalone } from './platform.js';
import { markup } from './markup.js';
import { Store } from './store.js';
import * as SC from './scenes.js';
import { LANG, tr, trs } from './i18n.js';
import * as TK from '../../shared/rules.js';

const hooks = { after: null }; // called once after every repaint
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const I = {
  map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
  cash: 'M3 7h18v10H3zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 10v4M18 10v4',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100',
  bell: 'M6 17h12l-1.500-2.500V10a4.500 4.500 0 0 0-9 0v4.500zM10 20h4',
  nav: 'M20 4L4 11l7 2 2 7z',
  people:
    'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c.5-3.500 3-5 6-5s5.500 1.500 6 5M16 5.500a3 3 0 0 1 0 5.500M18 14.500c2 .6 3 2 3.300 4.500',
  star: 'M12 4l2.500 5.200 5.500.8-4 4 1 5.700-5-2.700-5 2.700 1-5.700-4-4 5.500-.8z',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  bag: 'M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0',
  list: 'M7 4h10v16l-2.5-2-2.5 2-2.5-2L7 20zM10 9h4M10 13h4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-4 4-6 8-6s7 2 8 6',
  back: 'M15 5l-7 7 7 7',
  heart: 'M12 20C5 15 3 12 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1C21 12 19 15 12 20z',
  phone: 'M6 3h4l1.500 5L9 10c1 2.500 2.500 4 5 5l2-2.500 5 1.500v4c0 2-1 3-3 3C10 21 3 14 3 6c0-2 1-3 3-3z',
  find: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  x: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12l5 5 9-10',
  snd: 'M4 10v4h4l5 4V6L8 10zM16 9q3 3 0 6',
  swap: 'M8 4v15M4 15l4 4 4-4M16 20V5M12 9l4-4 4 4',
  plus: 'M12 5v14M5 12h14',
  pin: 'M12 21c5-6 7-9 7-12a7 7 0 0 0-14 0c0 3 2 6 7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  table: 'M3 9h18M6 9v10M18 9v10M9 5h6',
};
const ico = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const money = n => `<span class="num">${Math.round(+n || 0).toLocaleString('ru-RU')} ₴</span>`;
const pad = n => String(n).padStart(2, '0');
const today = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const time = t => {
  const d = new Date(t);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const when = t => {
  const d = new Date(t);
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}, ${time(t)}`;
};
const soon = new Date(Date.now() + 36e5 * 2);

// Where the app is open: install hints and paddings depend on it
const S = { os, inapp, standalone, sheet: null, q: '', group: '', tab: '', offline: !navigator.onLine }; // Screen state
const F = {
  date: today(soon),
  time: pad(soon.getHours()) + ':00',
  guests: 2,
  cls: 'eco',
  pay: 'cash',
  mode: 'delivery',
  ...Store.ls.get('me', {}),
}; // Form fields
const views = {},
  acts = {};
const pic = (o, cls = 'pic') =>
  markup`
    <div class="${cls}">
      ${Store.photo(o.photo) ? `<img src="${esc(Store.photo(o.photo))}" alt="" loading="lazy">` : SC.scene(o.scene || 'taxi', o.kind === 'taxi' ? o.color : undefined)}
    </div>
  `;
const art = i =>
  markup`
    <div class="art">
      ${Store.photo(i.photo) ? `<img src="${esc(Store.photo(i.photo))}" alt="" loading="lazy">` : SC.dish(i.art)}
    </div>
  `;
const inp = (k, label, o = {}) =>
  markup`
    <label class="f">
      <span>${label}</span>
      <input id="f-${k}" data-f="${k}" value="${esc(F[k])}" type="${o.type || 'text'}" ${o.attr || ''} placeholder="${esc(o.ph || '')}">
    </label>
  `;
const area = (k, label, ph = '') =>
  markup`
    <label class="f">
      <span>${label}</span>
      <textarea id="f-${k}" data-f="${k}" placeholder="${esc(ph)}">${esc(F[k])}</textarea>
    </label>
  `;
const sel = (k, label, opts) =>
  markup`
    <label class="f">
      <span>${label}</span>
      <select id="f-${k}" data-f="${k}">
        ${opts.map(([v, t]) => `<option value="${esc(v)}" ${String(F[k]) === String(v) ? 'selected' : ''}>${esc(t)}</option>`).join('')}
      </select>
    </label>
  `;
const seg = (k, opts) =>
  markup`
    <div class="seg">
      ${opts
        .map(
          ([v, t]) => markup`
        <button type="button" class="${F[k] === v ? 'on' : ''}" aria-pressed="${F[k] === v}" data-a="set" data-v="${k}:${v}">${t}</button>
      `,
        )
        .join('')}
    </div>
  `;
const tel = p =>
  p ? `<a class="phone" href="tel:${esc(String(p).replace(/[^+\d]/g, ''))}">${esc(p)}</a>` : '';
const phoneOr = p => (p.phone ? tel(p.phone) : '<span class="mute">Телефон скоро появится</span>');
const empty = (scene, t, d, btn = '') =>
  markup`
    <div class="empty">
      <div class="pic">${SC.scene(scene)}</div>
      <h2>${t}</h2>
      <p class="mute">${d}</p>${btn}
    </div>
  `;

// Repainting touches only what differs, so animations and typing survive
function morph(a, b) {
  const x = [...a.childNodes],
    y = [...b.childNodes];
  y.forEach((n, i) => {
    const o = x[i];
    if (!o) return a.append(n);
    if (
      o.nodeType !== n.nodeType ||
      o.nodeName !== n.nodeName ||
      (o.nodeType === 1 && o.dataset?.k !== n.dataset?.k)
    )
      return o.replaceWith(n);
    if (o.nodeType !== 1) {
      if (o.data !== n.data) o.data = n.data;
      return;
    }
    if (o.isEqualNode(n)) return sync(o);
    if (o.classList.contains('lmap')) {
      if (n.dataset.m !== undefined) o.dataset.m = n.dataset.m;
      return;
    }
    if (o.classList.contains('scene')) {
      const off = o.classList.contains('off');
      o.classList.remove('off');
      if (!o.isEqualNode(n)) o.replaceWith(n);
      else if (off) o.classList.add('off');
      return;
    }
    for (const t of [...o.attributes]) if (!n.hasAttribute(t.name)) o.removeAttribute(t.name);
    for (const t of n.attributes) if (o.getAttribute(t.name) !== t.value) o.setAttribute(t.name, t.value);
    morph(o, n);
    sync(o);
  });
  x.slice(y.length).forEach(n => n.remove());
}
const sync = o => {
  const k = o.dataset?.f;
  if (k && o !== document.activeElement && o.value !== String(F[k] ?? '')) o.value = F[k] ?? '';
};

const seen = new IntersectionObserver(es =>
  es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)),
);
const HOME = Store.ROLE === 'admin' ? 'admin' : 'work';
const route = () => {
  let h = '';
  try {
    h = decodeURIComponent(location.hash.slice(1));
  } catch {}
  return Store.ROLE ? HOME : h || 'client';
};
let last = '';
function render() {
  const r = route(),
    v =
      views[r] ||
      (r.startsWith('p-') && views.partner) ||
      (r.startsWith('o-') && views.order) ||
      views.client;
  const t = document.createElement('template');
  let html;
  try {
    html = v(r);
  } catch (e) {
    console.error(e);
    html = empty(
      'plumb',
      'Экран не открылся',
      'Обновите страницу или вернитесь на главную.',
      `<button class="btn" data-a="go" data-v="client">На главную</button>`,
    );
  }
  t.innerHTML =
    html +
    (S.sheet
      ? markup`
        <div class="ovl" data-a="shut" data-k="ovl">
          <div class="sheet" tabindex="-1" role="dialog" aria-modal="true" data-k="sheet">${S.sheet()}</div>
        </div>
      `
      : '');
  tr(t.content);
  const app = document.getElementById('app');
  morph(app, t.content);
  app.querySelectorAll('.scene').forEach(s => seen.observe(s));
  if (last !== r) {
    last = r;
    scrollTo(0, 0);
  }
  hooks.after?.();
  document.documentElement.lang = LANG;
}
let raf;
const draw = () => {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(render);
};
const go = r => {
  if (Store.ROLE) {
    location.href = '/' + (r === 'client' ? '' : '#' + r);
    return;
  }
  S.sheet = null;
  SC.stop();
  S.snd = false;
  if (route() === r) draw();
  else location.hash = r;
};
addEventListener('hashchange', () => {
  S.sheet = null;
  S.q = '';
  S.group = '';
  S.tab = '';
  SC.stop();
  S.snd = false;
  draw();
});
const open = f => {
  S.sheet = f;
  draw();
  setTimeout(() => document.querySelector('.sheet')?.focus({ preventScroll: true }), 60);
};

let tt;
const toast = (m, err) => {
  document.querySelector('.toast')?.remove();
  const d = document.createElement('div');
  d.className = 'toast' + (err ? ' err' : '');
  d.setAttribute('role', 'status');
  d.textContent = trs(m);
  document.body.append(d);
  clearTimeout(tt);
  tt = setTimeout(() => d.remove(), err ? 6000 : 3800);
};
const need = (test, msg, field) => {
  if (test) return;
  const e = Error(msg);
  e.user = 1;
  e.field = field;
  throw e;
};

let lock = false;
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-a]');
  if (!el) return;
  if (el.dataset.a === 'shut' && el.classList.contains('ovl') && e.target !== el) return;
  SC.wake();
  const f = acts[el.dataset.a];
  if (!f) return;
  if (el.tagName !== 'A') e.preventDefault();
  if (lock) return;
  lock = true;
  try {
    await f(el.dataset.v, el);
  } catch (x) {
    if (!x.user) console.error(x);
    toast(x.user ? x.message : 'Что-то пошло не так, попробуйте ещё раз', true);
    if (x.field) document.getElementById('f-' + x.field)?.focus();
  }
  lock = false;
  draw();
});
const ME = ['name', 'phone', 'addr'];
document.addEventListener('input', e => {
  const k = e.target.dataset?.f;
  if (!k) return;
  F[k] = e.target.value;
  if (ME.includes(k)) Store.ls.set('me', Object.fromEntries(ME.map(m => [m, F[m]])));
  if (
    e.target.dataset.live !== undefined ||
    e.target.tagName === 'SELECT' ||
    /date|time|number/.test(e.target.type)
  )
    draw();
});
document.addEventListener('change', async e => {
  const k = e.target.dataset?.file;
  if (!k || !e.target.files[0]) return;
  try {
    toast('Загружаем фото…');
    await acts['file-' + k](await Store.upload(e.target.files[0]), e.target);
    toast('Фото сохранено');
  } catch (x) {
    toast(x.user ? x.message : 'Фото не загрузилось', true);
  }
  draw();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && S.sheet) {
    S.sheet = null;
    draw();
  }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('g[data-a]')) {
    e.preventDefault();
    e.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }
});
addEventListener('online', () => {
  S.offline = false;
  draw();
});
addEventListener('offline', () => {
  S.offline = true;
  draw();
});

Object.assign(acts, {
  go,
  shut: () => {
    S.sheet = null;
  },
  set: v => {
    const i = v.indexOf(':');
    F[v.slice(0, i)] = v.slice(i + 1);
  },
  tab: v => {
    S.tab = v;
    scrollTo(0, 0);
  },
  group: v => {
    S.group = S.group === v ? '' : v;
  },
});

// Shared blocks
const tag = o => `<span class="tag ${esc(o.status)}">${TK.STATUS[o.status] || esc(o.status)}</span>`;
const steps = o => {
  const f = TK.closed(o) && o.status !== 'done' ? ['new', o.status] : TK.FLOW[o.mode] || [],
    at = f.indexOf(o.status);
  return markup`
    <ol class="steps">
      ${f
        .map(
          (s, i) => markup`
        <li class="${i < at || o.status === 'done' ? 'did' : i === at ? 'now' : ''}">
          <span>${TK.STATUS[s]}</span>
          <span class="num sm">
            ${(l => (l ? time(l.t) : ''))((o.log || []).find(l => l.s === s))}
          </span>
        </li>
      `,
        )
        .join('')}
    </ol>
  `;
};
const items = o =>
  o.mode === 'ride'
    ? markup`
      <p>
        <b>${esc(o.ride.from.text) || 'Точка на карте'}</b> → <b>${esc(o.ride.to.text) || 'Точка на карте'}</b>, ${String(o.km).replace('.', ',')} км, <span>${(TK.CLASSES[o.ride.cls] || [''])[0]}</span>
      </p>
    `
    : (o.items || []).length
      ? `<ul>${o.items.map(i => `<li><span>${esc(i.name)}</span> × ${+i.n}</li>`).join('')}</ul>`
      : '';
const ticket = o =>
  markup`
    <div class="ticket">
      <h4>Мульти</h4>
      <p style="text-align:center">${esc(o.pname)}</p>
      <hr>
      <div>
        <span>Заказ</span>
        <b>№ ${esc(o.num)}</b>
      </div>
      <div>
        <span>Время</span>
        <span>${when(o.ts)}</span>
      </div>
      <div>
        <span>Способ</span>
        <span>${TK.MODE[o.mode]}</span>
      </div>
      ${o.table ? `<div><span>Стол</span><b>${esc(o.table)}, ${esc(o.time)}</b></div>` : ''}
      <hr>
      ${
        o.mode === 'ride'
          ? items(o)
          : (o.items || [])
              .map(
                i =>
                  `<div><span>${esc(i.name)} × ${+i.n}</span><span>${Math.round(i.price * i.n)}</span></div>`,
              )
              .join('')
      }${o.mode === 'delivery' ? `<div><span>Доставка</span><span>${o.total - o.items.reduce((s, i) => s + i.price * i.n, 0)}</span></div>` : ''}
      <hr>
      <div style="font-weight:700;font-size:18px">
        <span>Итого</span>
        <span>${money(o.total)}</span>
      </div>
      ${o.total ? `<div><span>Оплата</span><span>${TK.PAY[o.pay]}</span></div>` : ''}
      <span class="stamp" style="color:${o.paid || !o.total ? '#0b7a4b' : '#c4271b'}">
        ${!o.total ? 'Бронь без оплаты' : o.paid ? 'Оплачен' : 'Не оплачен'}
      </span>
    </div>
  `;
const receipt = o => `<div class="prn"></div><div class="paper">${ticket(o)}</div>`;

export {
  F,
  S,
  acts,
  area,
  art,
  draw,
  empty,
  esc,
  go,
  hooks,
  ico,
  inp,
  items,
  money,
  need,
  open,
  phoneOr,
  pic,
  receipt,
  render,
  route,
  seg,
  sel,
  steps,
  tag,
  tel,
  ticket,
  time,
  toast,
  today,
  views,
  when,
};
