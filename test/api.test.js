/* Runs the built worker with a real D1 database in memory. Run `npm run build` first. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { after, before, describe, it } from 'node:test';
import { createTestHarness } from 'wrangler';

const setupCode = process.env.SETUP_CODE || (await readFile('.setup-code', 'utf8')).trim();
const PIN = '482913';
let admin;

const server = createTestHarness({
  workers: [
    {
      config: {
        name: 'multi-test',
        main: 'dist/_worker.js',
        compatibility_date: '2026-12-01',
        d1_databases: [{ binding: 'DB', database_name: 'multi', database_id: 'test' }],
      },
    },
  ],
});

const call = async (name, body, { token, client = 'client-anna' } = {}) => {
  const res = await server.fetch('/api/' + name, {
    method: body ? 'POST' : 'GET',
    headers: {
      'content-type': 'application/json',
      'x-client': client,
      ...(token && { authorization: 'Bearer ' + token }),
    },
    ...(body && { body: JSON.stringify(body) }),
  });
  return { status: res.status, ...(await res.json()) };
};
const write = (col, id, patch, who) => call('write', { col, id, patch }, who);

// Applies, gets approved and signs in; returns the new partner
const join = async (kind, route, phone, extra = {}) => {
  await call('apply', { kind, name: kind, phone, pin: PIN, ...extra }, { client: 'staff-' + kind });
  const { apps } = await call('state', null, { token: admin });
  const [id] = Object.entries(apps).find(([, a]) => a.phone === phone && a.status === 'pending');
  await call('decide', { id, ok: true }, { token: admin });
  const client = 'staff-' + kind;
  return { ...(await call('login', { route, phone, pin: PIN }, { client })), client };
};

before(() => server.listen());
after(() => server.close());

describe('owner', () => {
  it('refuses a wrong setup code and a guessable PIN', async () => {
    assert.equal((await call('setup', { code: 'WRONG', pin: PIN })).status, 403);
    assert.equal((await call('setup', { code: setupCode, pin: '111111' })).status, 400);
  });
  it('creates the administrator exactly once', async () => {
    const first = await call('setup', { code: setupCode, pin: PIN });
    assert.equal(first.status, 200);
    admin = first.token;
    assert.equal((await call('setup', { code: setupCode, pin: PIN })).status, 403);
  });
  it('signs in with the PIN and refuses a wrong one', async () => {
    assert.equal((await call('login', { route: 'admin', pin: '918273' })).status, 403);
    assert.equal((await call('login', { route: 'admin', pin: PIN })).status, 200);
  });
});

describe('approval', () => {
  it('keeps a courier out until the administrator approves', async () => {
    const phone = '+49155500001';
    await call('apply', { kind: 'courier', name: 'Max', phone, pin: PIN });
    assert.equal((await call('login', { route: 'courier', phone, pin: PIN })).status, 403);
  });
  it('lets nobody but the administrator decide', async () => {
    const { apps } = await call('state', null, { token: admin });
    const [id] = Object.keys(apps);
    assert.equal((await call('decide', { id, ok: true })).status, 403);
  });
});

describe('a delivery from cart to doorstep', () => {
  let cafe, courier, order;
  const menu = [{ id: 'soup', name: 'Soup', price: 7.4 }];
  const place = extra =>
    call('order', {
      pid: cafe.id,
      mode: 'delivery',
      name: 'Anna',
      phone: '+49155500099',
      addr: 'Gartenweg 12',
      items: [{ id: 'soup', n: 2 }],
      ...extra,
    });

  before(async () => {
    cafe = await join('food', 'restaurant', '+49155500002');
    courier = await join('courier', 'courier', '+49155500003');
    await write('partners', cafe.id, { items: menu, closed: false, fee: 2.9 }, cafe);
    await write('partners', courier.id, { online: true }, courier);
  });

  it('counts the total on the server and ignores the price from the phone', async () => {
    order = await place({ total: 1, items: [{ id: 'soup', n: 2, price: 1 }] });
    const { orders } = await call('state');
    assert.equal(orders[order.id].total, 17.7);
  });
  it('shows a free order to couriers without the customer contacts', async () => {
    await write('orders', order.id, { eta: 30, status: 'cooking' }, cafe);
    const { orders } = await call('state', null, courier);
    assert.equal(orders[order.id].free, true);
    assert.equal(orders[order.id].phone, '');
    assert.equal(orders[order.id].addr, '');
  });
  it('does not let a stranger touch the order', async () => {
    const res = await write('orders', order.id, { status: 'cancelled' }, { client: 'client-stranger' });
    assert.equal(res.status, 403);
  });
  it('opens the address once the courier takes the order', async () => {
    await write('orders', order.id, { courier: courier.id }, courier);
    const { orders } = await call('state', null, courier);
    assert.equal(orders[order.id].addr, 'Gartenweg 12');
  });
  it('finishes only after the payment is confirmed', async () => {
    await write('orders', order.id, { status: 'ready' }, cafe);
    await write('orders', order.id, { status: 'onway' }, courier);
    assert.equal((await write('orders', order.id, { status: 'done' }, courier)).status, 400);
    assert.equal((await write('orders', order.id, { paid: true, status: 'done' }, courier)).status, 200);
  });
  it('never sells one table twice', async () => {
    const date = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
    const table = { mode: 'table', items: [], table: 3, guests: 2, date };
    assert.equal((await place({ ...table, time: '19:00' })).status, 200);
    assert.equal((await place({ ...table, time: '19:30' })).status, 409);
  });
  it('erases the customer on request and keeps the sums', async () => {
    assert.equal((await call('forget', {})).status, 200);
    const mine = await call('state');
    assert.equal(mine.orders[order.id], undefined);
    const { orders } = await call('state', null, cafe);
    const { name, phone, addr, total } = orders[order.id];
    assert.deepEqual({ name, phone, addr, total }, { name: '–', phone: '', addr: '', total: 17.7 });
  });
  it('refuses orders outside opening hours', async () => {
    const hour = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit' }).format();
    const clock = h => String((hour + h) % 24).padStart(2, '0') + ':00';
    await write('partners', cafe.id, { hours: `${clock(2)}–${clock(4)}` }, cafe);
    assert.equal((await place()).status, 400);
  });
  it('lets a business change neither its commission nor its neighbour', async () => {
    assert.equal((await write('partners', cafe.id, { rate: 0 }, cafe)).status, 403);
    assert.equal((await write('partners', courier.id, { name: 'x' }, cafe)).status, 403);
  });
  it('signs a blocked partner out at once', async () => {
    await write('partners', courier.id, { blocked: true }, { token: admin });
    assert.equal((await call('state', null, courier)).status, 401);
  });
});
