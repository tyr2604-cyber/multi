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
    toast('Готово, заказ завершён');
  },
  paid: id => Store.write('orders', id, { paid: true }),
  self: id => Store.write('orders', id, { self: true }),
  deny: id =>
    open(
      () =>
        markup`
          <h2>
            ${find(id)?.status === 'new' ? 'Отклонить заказ?' : 'Отменить заказ?'}
          </h2>
          <p>Клиент сразу увидит отказ. Лучше сначала позвонить и предложить замену.</p>
          <button class="btn hot" data-a="deny2" data-v="${esc(id)}">Да</button>
          <button class="btn lite" data-a="shut">Нет</button>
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
    toast('Заказ ваш');
  },
  drop: id =>
    open(
      () =>
        markup`
          <h2>Отказаться от заказа?</h2>
          <p>Его увидят другие. Частые отказы заметит администратор.</p>
          <button class="btn hot" data-a="drop2" data-v="${esc(id)}">Отказаться</button>
          <button class="btn lite" data-a="shut">Оставить себе</button>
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
          <button class="btn" data-a="print" data-v="${esc(id)}">Напечатать</button>
          <button class="btn lite" data-a="shut">Закрыть</button>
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
          <h2>${b ? 'Изменить' : 'Новая позиция'}</h2>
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
            <span>Фото</span>
            <input type="file" accept="image/*" data-file="item" id="f-file">
          </label>${inp('iname', 'Название')}
          <div class="two">
            ${inp('iprice', 'Цена, ₴', {
              type: 'number',
              attr: 'min="0" step="1" inputmode="numeric"',
            })}${p.kind === 'food' ? inp('icat', 'Раздел меню', { ph: 'Супы, Пицца' }) : inp('iunit', 'За что цена', { ph: 'чел, шт, ч' })}
          </div>${area(
            'idesc',
            'Описание',
            'Состав, вес, что входит',
          )}${p.kind === 'food' ? inp('igroup', 'Группа для сравнения цен', { ph: 'Борщ, Маргарита' }) : ''}
          <button class="btn hot wide" data-a="save-item" data-v="${esc(v)}">Сохранить</button>
          ${b ? `<button class="btn lite" data-a="del-item" data-v="${esc(v)}">Удалить</button>` : ''}
          <button class="btn lite" data-a="shut">Закрыть</button>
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
    need(F.iname.trim(), 'Укажите название', 'iname');
    need(+F.iprice > 0 && +F.iprice < 1e6, 'Укажите цену числом', 'iprice');
    const i = {
      ...(l.find(x => x.id === b) || {
        id: 'i' + Date.now().toString(36),
        art: ['food', 'shop'].includes(p.kind) ? 'plate' : '',
      }),
      name: F.iname.trim().slice(0, 80),
      price: Math.round(+F.iprice),
      desc: (F.idesc || '').slice(0, 300),
      group: (F.igroup || '').trim(),
      cat: (F.icat || '').trim().slice(0, 40),
      unit: (F.iunit || '').trim().slice(0, 8),
      photo: F.iphoto || '',
    };
    await saveItems(p, b ? l.map(x => (x.id === b ? i : x)) : [...l, i]);
    S.sheet = null;
    toast('Сохранено, клиенты уже видят');
  },
  'del-item': async v => {
    const [a, b] = v.split('/'),
      p = Store.partner(a);
    await saveItems(
      p,
      p.items.filter(x => x.id !== b),
    );
    S.sheet = null;
    toast('Удалено');
  },
  'save-p': async id => {
    const p = Store.partner(id),
      d = {};
    need(String(F.p_name).trim(), 'Укажите название', 'p_name');
    PK.forEach(k => {
      if (k === 'rate' || (k === 'phone' && R !== 'admin')) return;
      const v = F['p_' + k];
      if (String(v ?? '') !== String(p[k] ?? ''))
        d[k] = NUM.includes(k) ? Math.max(0, +v || 0) : String(v).trim().slice(0, 300);
    });
    if (Object.keys(d).length) await Store.write('partners', id, d);
    toast('Сохранено');
  },
  shop: id => Store.write('partners', id, { closed: !Store.partner(id).closed }),
  loc: id =>
    Maps.choose('Где вы находитесь', Store.partner(id).loc, async p => {
      await Store.write('partners', id, { loc: p, ...(Store.partner(id).addr ? {} : { addr: p.text }) });
      F._p = '';
    }),
  'light-save': async id => {
    const l = String(F.p_light || '')
      .split('\n')
      .map(s => s.match(/^(.+?)[\s:–-]+(\d+)\D*$/))
      .filter(Boolean)
      .map(m => [m[1].trim(), +m[2]]);
    need(l.length, 'Напишите блюдо и цену, например: Борщ - 125', 'p_light');
    await Store.write('partners', id, { light: l });
    toast('Сохранено для режима «Нет света»');
  },
  lang: nextLang,
});
