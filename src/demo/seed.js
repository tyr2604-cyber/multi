/* First contents of the demo database: a town on the map, a courier, a driver and an evening of orders. */
import { DBX, createSchema } from '../server/db.js';
import { DAY, sha } from '../server/util.js';
import { PARTNERS } from '../shared/partners.js';
import * as TK from '../shared/rules.js';
import { STAFF } from './staff.js';

const MINUTE = 6e4;
const CENTER = { lat: 51.7889, lng: 11.1475, text: 'Quedlinburg' };
const COURIER = {
  kind: 'courier',
  name: 'Mara Lindner',
  phone: '+49 30 23125 701',
  tag: 'Courier',
  scene: 'parcel',
  move: 'Bicycle',
  online: true,
};
const DRIVER = {
  kind: 'driver',
  name: 'Thomas Berger',
  phone: '+49 30 23125 801',
  tag: 'Driver',
  scene: 'driver',
  car: 'Touran',
  color: 'Cream',
  plate: 'MU LT 24',
  co: '',
  online: true,
};
const GUESTS = [
  {
    name: 'Lea Hartmann',
    addr: 'Gartenweg 21',
    lines: [
      ['clas', 2],
      ['frie', 1],
    ],
    age: 2,
    status: 'new',
  },
  {
    name: 'Jonas Weber',
    addr: 'Uferweg 5',
    lines: [
      ['bbq', 1],
      ['frie', 1],
    ],
    age: 64,
    status: 'done',
  },
  { name: 'Aylin Kaya', addr: 'Schlossstraße 18', lines: [['skew', 2]], age: 118, status: 'done' },
  {
    name: 'Emma Schulz',
    addr: 'Hauptstraße 7',
    lines: [
      ['caeg', 1],
      ['clas', 1],
    ],
    age: 171,
    status: 'done',
  },
];

const near = (dx, dy) => ({ lat: CENTER.lat + dy, lng: CENTER.lng + dx });

function pastOrder(guest, index) {
  const shop = PARTNERS.find(p => p.id === STAFF.restaurant.id);
  const items = guest.lines.map(([id, n]) => {
    const { name, price } = shop.items.find(i => i.id === id);
    return { id, name, price, n };
  });
  const ts = Date.now() - guest.age * MINUTE;
  const steps = guest.status === 'done' ? TK.FLOW.delivery : ['new'];
  const order = {
    pid: shop.id,
    pname: shop.name,
    kind: shop.kind,
    mode: 'delivery',
    name: guest.name,
    phone: `+49 30 23125 9${10 + index}`,
    addr: guest.addr,
    pay: index % 2 ? 'transfer' : 'cash',
    note: '',
    items,
    status: guest.status,
    paid: guest.status === 'done',
    ts,
    num: String(4821 - index * 13),
    demo: 1,
    cfee: shop.fee,
    from: TK.locOf(shop, CENTER),
    to: { ...near(0.006 - index * 0.004, 0.003 + index * 0.001), text: guest.addr },
    log: steps.map((s, i) => ({ s, t: ts + i * 9 * MINUTE })),
    ...(guest.status === 'done' && { courier: 'c1' }),
  };
  order.total = TK.total(shop, order);
  return order;
}

async function seed(d1) {
  // Starting over opens a second database in the same worker, so its schema cannot rely on the first
  await createSchema(d1);
  const D = DBX(d1);
  if (await D.meta('admin')) return;
  const till = Date.now() + 365 * DAY;
  await D.run([
    D.q("INSERT INTO meta VALUES('admin',?)", '{}'),
    D.put('conf', 'main', { city: CENTER.text, center: CENTER, demo: true, fee: 10 }),
    D.put('partners', 'c1', COURIER),
    D.put('partners', 'd1', DRIVER),
    D.put('pos', 'c1', { ...near(0.002, 0.001), t: Date.now() }),
    D.put('pos', 'd1', { ...near(-0.004, -0.002), t: Date.now() }),
    // Visitors come at any hour, so nothing in the demo town ever closes
    ...PARTNERS.filter(p => p.items).map(p =>
      D.put('partners', p.id, {
        hours: 'Always open in the demo',
        loc: { ...TK.locOf({ ...p, demo: 1 }, CENTER), text: p.addr || '' },
      }),
    ),
    ...GUESTS.map(pastOrder).map((o, i) =>
      D.put('orders', 'seed' + i, o, { ts: o.ts, a: o.pid, c: o.courier, s: o.status }),
    ),
    ...(await Promise.all(
      Object.values(STAFF).map(async ({ id, token }) =>
        D.put('ses', await sha(token), { id, till }, { a: id }),
      ),
    )),
  ]);
}

export { seed };
