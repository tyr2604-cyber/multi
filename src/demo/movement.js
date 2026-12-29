/* In the demo nobody really rides through the town, so positions follow the status of the order. */
import * as TK from '../shared/rules.js';

const TRIP = 6e4;
const between = (a, b, k) => ({ lat: a.lat + (b.lat - a.lat) * k, lng: a.lng + (b.lng - a.lng) * k });
const since = (order, status) => Date.now() - (order.log.find(l => l.s === status)?.t ?? Date.now());

function whereIs(order) {
  const { mode, status, ride } = order;
  const from = mode === 'ride' ? ride.from : order.from;
  if (!from) return null;
  const nearby = { lat: from.lat + 0.004, lng: from.lng + 0.007 };
  const to = (mode === 'ride' ? ride.to : order.to) || nearby;
  const outside = { lat: from.lat + 0.004, lng: from.lng - 0.006 };
  if (['onway', 'riding'].includes(status))
    return between(from, to, Math.min(1, since(order, status) / TRIP));
  if (status === 'accepted') return between(outside, from, Math.min(1, since(order, status) / TRIP));
  return from;
}

async function moveEveryone(D) {
  const active = Object.values(await D.docs("col='orders' AND c IS NOT NULL ORDER BY ts DESC LIMIT 20"));
  for (const order of active.filter(o => !TK.closed(o))) {
    const place = whereIs(order);
    if (place) await D.put('pos', order.courier, { lat: place.lat, lng: place.lng, t: Date.now() }).run();
  }
}

export { moveEveryone };
