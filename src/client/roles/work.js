/* Work screen of the signed-in person and the actions of partners, couriers and drivers. */
import { markup } from '../core/markup.js';
import * as UI from '../core/ui.js';
import { F, S, acts, area, esc, inp, need, open, toast, views } from '../core/ui.js';
import { NUM, PK, R, find, me } from './shell.js';
import { gate } from './access.js';
import { rider } from './rider.js';
import { cabinet } from './partner.js';
import { Store } from '../core/store.js';
import * as TK from '../../shared/rules.js';
import * as Maps from '../core/map.js';
import { nextLang } from '../core/i18n.js';

views.work = () => {
  const p = me();
  return !p ? gate() : ['courier', 'driver'].includes(p.kind) ? rider(p) : cabinet(p);
};

const saveItems = (p, items) => Store.write('partners', p.id, { items });
Object.assign(acts, {
  next: async id => {
    const o = find(id);
    await Store.write('orders', id, { status: TK.mover(o).next });
  },
  accept: async v => {
    const [id, n] = v.split('/');
    await Store.write('orders', id, { eta: +n, status: 'cooking' });
  },
  paydone: async id => {
    await Store.write('orders', id, { paid: true, status: 'done' });
    toast('Done, the order is complete');
  },
  paid: id => Store.write('orders', id, { paid: true }),
  self: id => Store.write('orders', id, { self: true }),
  deny: id =>
    open(
      () =>
        markup`
          <h2>
            ${find(id)?.status === 'new' ? 'Decline the order?' : 'Cancel the order?'}
          </h2>
          <p>The customer will see it immediately. It is better to call first and offer a replacement.</p>
          <button class="btn hot" data-a="deny2" data-v="${esc(id)}">Yes</button>
          <button class="btn lite" data-a="shut">No</button>
        `,
    ),
  deny2: async id => {
    S.sheet = null;
    await Store.write('orders', id, { status: 'rejected' });
  },
  take: async id => {
    await Store.write('orders', id, { courier: Store.ses.id });
    F.cur = id;
    scrollTo(0, 0);
    toast('The order is yours');
  },
  drop: id =>
    open(
      () =>
        markup`
          <h2>Give up this order?</h2>
          <p>Others will see it. The administrator will notice frequent refusals.</p>
          <button class="btn hot" data-a="drop2" data-v="${esc(id)}">Give up</button>
          <button class="btn lite" data-a="shut">Keep it</button>
        `,
    ),
  drop2: async id => {
    S.sheet = null;
    await Store.write('orders', id, { courier: '' });
  },
  chek: id =>
    open(
      () =>
        markup`${UI.receipt(find(id))}
          <button class="btn" data-a="print" data-v="${esc(id)}">Print</button>
          <button class="btn lite" data-a="shut">Close</button>
        `,
    ),
  print: id => {
    const d = document.createElement('div');
    d.innerHTML = UI.ticket(find(id));
    const t = d.firstChild;
    document.body.append(t);
    print();
    t.remove();
  },
  hide: async v => {
    const [a, b] = v.split('/'),
      p = Store.partner(a);
    await saveItems(
      p,
      p.items.map(i => (i.id === b ? { ...i, hidden: !i.hidden } : i)),
    );
  },
  edit: v => {
    const [a, b] = v.split('/'),
      p = Store.partner(a),
      i = (p.items || []).find(x => x.id === b) || {};
    Object.assign(F, {
      iname: i.name || '',
      iprice: i.price || '',
      idesc: i.desc || '',
      igroup: i.group || '',
      icat: i.cat || '',
      iunit: i.unit || '',
      iphoto: i.photo || '',
    });
    open(
      () =>
        markup`
          <h2>${b ? 'Edit' : 'New item'}</h2>
          ${
            F.iphoto
              ? markup`
            <div class="pic">
              <img src="${esc(Store.photo(F.iphoto))}" alt="" style="width:100%;height:100%;object-fit:cover">
            </div>
          `
              : ''
          }
          <label class="f">
            <span>Photo</span>
            <input type="file" accept="image/*" data-file="item" id="f-file">
          </label>${inp('iname', 'Name')}
          <div class="two">
            ${inp('iprice', 'Price, €', {
              type: 'number',
              attr: 'min="0" step="0.01" inputmode="decimal"',
            })}${p.kind === 'food' ? inp('icat', 'Menu section', { ph: 'Soups, Pizza' }) : inp('iunit', 'Price per', { ph: 'person, piece, hour' })}
          </div>${area(
            'idesc',
            'Description',
            'Ingredients, weight, what is included',
          )}${p.kind === 'food' ? inp('igroup', 'Price comparison group', { ph: 'Soup, Margherita' }) : ''}
          <button class="btn hot wide" data-a="save-item" data-v="${esc(v)}">Save</button>
          ${b ? `<button class="btn lite" data-a="del-item" data-v="${esc(v)}">Delete</button>` : ''}
          <button class="btn lite" data-a="shut">Close</button>
        `,
    );
  },
  'file-item': u => {
    F.iphoto = u;
  },
  'file-cover': (u, el) => Store.write('partners', el.dataset.id, { photo: u }),
  'save-item': async v => {
    const [a, b] = v.split('/'),
      p = Store.partner(a),
      l = p.items || [];
    need(F.iname.trim(), 'Enter a name', 'iname');
    need(+F.iprice > 0 && +F.iprice < 1e6, 'Enter the price as a number', 'iprice');
    const i = {
      ...(l.find(x => x.id === b) || {
        id: 'i' + Date.now().toString(36),
        art: ['food', 'shop'].includes(p.kind) ? 'plate' : '',
      }),
      name: F.iname.trim().slice(0, 80),
      price: TK.cents(+F.iprice),
      desc: (F.idesc || '').slice(0, 300),
      group: (F.igroup || '').trim(),
      cat: (F.icat || '').trim().slice(0, 40),
      unit: (F.iunit || '').trim().slice(0, 8),
      photo: F.iphoto || '',
    };
    await saveItems(p, b ? l.map(x => (x.id === b ? i : x)) : [...l, i]);
    S.sheet = null;
    toast('Saved, customers can already see it');
  },
  'del-item': async v => {
    const [a, b] = v.split('/'),
      p = Store.partner(a);
    await saveItems(
      p,
      p.items.filter(x => x.id !== b),
    );
    S.sheet = null;
    toast('Deleted');
  },
  'save-p': async id => {
    const p = Store.partner(id),
      d = {};
    need(String(F.p_name).trim(), 'Enter a name', 'p_name');
    PK.forEach(k => {
      if (k === 'rate' || (k === 'phone' && R !== 'admin')) return;
      const v = F['p_' + k];
      if (String(v ?? '') !== String(p[k] ?? ''))
        d[k] = NUM.includes(k) ? Math.max(0, +v || 0) : String(v).trim().slice(0, 300);
    });
    if (Object.keys(d).length) await Store.write('partners', id, d);
    toast('Saved');
  },
  shop: id => Store.write('partners', id, { closed: !Store.partner(id).closed }),
  loc: id =>
    Maps.choose('Where are you located', Store.partner(id).loc, async p => {
      await Store.write('partners', id, { loc: p, ...(Store.partner(id).addr ? {} : { addr: p.text }) });
      F._p = '';
    }),
  'light-save': async id => {
    const l = String(F.p_light || '')
      .split('\n')
      .map(s => s.match(/^(.+?)[\s:–-]+(\d+(?:[.,]\d{1,2})?)\D*$/))
      .filter(Boolean)
      .map(m => [m[1].trim(), +m[2].replace(',', '.')]);
    need(l.length, 'Write a dish and a price, for example: Soup - 6.50', 'p_light');
    await Store.write('partners', id, { light: l });
    toast('Saved for offline use');
  },
  lang: nextLang,
});
