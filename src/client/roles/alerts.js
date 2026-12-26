import { Store } from '../core/store.js';
import { R } from './shell.js';
import { trs } from '../core/i18n.js';
import * as SC from '../core/scenes.js';
import * as UI from '../core/ui.js';
import { toast } from '../core/ui.js';

// Sound and pop-ups about news
const known = new Set();
let first = true;
Store.on(() => {
  const s = Store.ses,
    l = Store.orders(),
    hit = [];
  l.forEach(o => {
    const k = o.id + (o.free ? 'f' : '');
    if (known.has(k)) return;
    known.add(k);
    if (first || !s) return;
    if (o.free) hit.push(R === 'driver' ? 'Новый вызов' : 'Новая доставка');
    else if ((o.pid === s.id || s.id === 'admin') && o.status === 'new')
      hit.push(`№ ${o.num}: ${trs('Новый заказ')}`);
  });
  if (R === 'admin')
    Store.apps().forEach(a => {
      if (!known.has(a.id)) {
        known.add(a.id);
        if (!first && a.status === 'pending') hit.push('Новая заявка');
      }
    });
  if (Store.D.ver) first = false;
  if (hit.length) {
    SC.ding();
    setTimeout(SC.ding, 700);
    navigator.vibrate?.([200, 100, 200]);
    toast(hit[0]);
  }
  UI.draw();
});
setInterval(() => {
  if (!document.hidden && Store.ses) UI.draw();
}, 30000);
