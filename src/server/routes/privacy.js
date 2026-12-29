/* Personal data: erased on request (GDPR, Article 17) and after three months without one. */
import * as TK from '../../shared/rules.js';
import { DAY, E } from '../util.js';

const KEEP = 90 * DAY;

// Sums and dishes stay for the books, the person disappears
const anonymous = order => {
  const { cid: _cid, _rev, ...rest } = order;
  const blank = point => point && { lat: +point.lat.toFixed(2), lng: +point.lng.toFixed(2), text: '' };
  return {
    ...rest,
    name: '–',
    phone: '',
    note: '',
    erased: true,
    ...('addr' in order && { addr: '', to: blank(order.to) }),
    ...(order.ride && { ride: { ...order.ride, from: blank(order.ride.from), to: blank(order.ride.to) } }),
  };
};

const erase = (D, id, order) =>
  D.put('orders', id, anonymous(order), { ts: order.ts, a: order.pid, c: order.courier, s: order.status });

async function forget(c) {
  const { D, cid } = c;
  if (!cid) throw E(400, 'Refresh the page');
  const orders = Object.entries(await D.docs("col='orders' AND b=?", cid)).filter(([, o]) => TK.closed(o));
  await D.run([
    ...orders.map(([id, order]) => erase(D, id, order)),
    ...orders.map(([id]) =>
      D.q("UPDATE docs SET j=json_set(j,'$.name','–') WHERE col='reviews' AND id=?", id),
    ),
    D.q("DELETE FROM docs WHERE col='subs' AND b=? AND a IS NULL", cid),
    D.q("DELETE FROM docs WHERE col='apps' AND b=? AND s='rejected'", cid),
  ]);
}

// Runs together with new orders, so no scheduler is needed
async function forgetOld(D) {
  const old = await D.docs(
    "col='orders' AND ts<? AND s IN('done','rejected','cancelled') AND b IS NOT NULL LIMIT 20",
    Date.now() - KEEP,
  );
  const batch = Object.entries(old).map(([id, order]) => erase(D, id, order));
  if (batch.length) await D.run(batch);
}

export { forget, forgetOld };
