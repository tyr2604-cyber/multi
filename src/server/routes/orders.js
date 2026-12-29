/* New orders and everything that follows a status change. */
import * as TK from '../../shared/rules.js';
import { limit } from '../db.js';
import { partners } from '../catalogue.js';
import { makeOrder, patchOrder } from '../orders.js';
import { E } from '../util.js';
import { APP_OF } from './applications.js';
import { forgetOld } from './privacy.js';

const idsOf = async (D, test) =>
  Object.entries(await partners(D))
    .filter(([, p]) => p.online && !p.blocked && test(p))
    .map(([id]) => id);

async function create(c, body) {
  if (!c.cid) throw E(400, 'Refresh the page');
  await limit(c.D, 'ord' + c.ip, 25, 9e5);
  const [id, order] = await makeOrder(c.D, body, c.cid);
  c.later(forgetOld(c.D));
  const label = `No. ${order.num}, ${TK.euro(order.total)}`;
  if (order.mode === 'ride') {
    const drivers = await idsOf(c.D, p => p.kind === 'driver' && (!p.co || p.co === order.pid));
    c.notify('a', [...drivers, order.pid], `New ride ${label}`, '/driver/');
  } else c.notify('a', [order.pid], `New order ${label}`, `/${APP_OF[order.kind]}/`);
  return { id };
}

async function change(c, id, patch) {
  const { D, me, cid } = c;
  const order = await D.get('orders', id);
  if (!order) throw E(404, 'Order not found');
  const before = order.status;
  patchOrder(order, patch, me, cid);
  await D.cas(id, order);

  if (TK.closed(order) && order.table) await D.q('DELETE FROM slots WHERE oid=?', id).run();
  if (patch.review)
    await D.put('reviews', id, {
      pid: order.pid,
      by: order.courier || '',
      name: order.name.split(' ')[0],
      ...order.review,
    }).run();
  await announce(c, id, order, before);
}

async function announce(c, id, order, before) {
  const { status, num, courier } = order;
  if (status === before) return;
  if (order.cid !== c.cid) c.notify('b', [order.cid], `No. ${num}: ${TK.STATUS[status]}`, '/#o-' + id);
  if (status === 'cancelled')
    c.notify('a', [order.pid, courier].filter(Boolean), `No. ${num} cancelled by the customer`, '/');
  if (order.mode !== 'delivery') return;
  if (status === 'cooking' && !order.self) {
    const couriers = await idsOf(c.D, p => p.kind === 'courier');
    c.notify('a', couriers, `Courier needed: ${order.pname}, ${TK.euro(order.cfee)}`, '/courier/');
  }
  if (status === 'ready' && courier) c.notify('a', [courier], `No. ${num} is ready for pickup`, '/courier/');
}

export { change, create };
