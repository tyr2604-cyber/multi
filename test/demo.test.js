/* The demo runs the real server on SQLite in WebAssembly. These tests do the same without a browser. */
import assert from 'node:assert/strict';
import { before, describe, it } from 'node:test';
import initSqlJs from 'sql.js';
import { createD1 } from '../src/demo/d1.js';
import { seed } from '../src/demo/seed.js';
import { STAFF } from '../src/demo/staff.js';
import worker from '../src/server/index.js';

let env;
const call = async (name, { body, token } = {}) => {
  const request = new Request('https://demo.test/api/' + name, {
    method: body ? 'POST' : 'GET',
    headers: { 'x-client': 'visitor', ...(token && { authorization: 'Bearer ' + token }) },
    ...(body && { body: JSON.stringify(body) }),
  });
  const response = await worker.fetch(request, env, { waitUntil() {} });
  return { status: response.status, ...(await response.json()) };
};
const step = (id, patch, who) =>
  call('write', { body: { col: 'orders', id, patch }, token: STAFF[who].token });

before(async () => {
  const SQL = await initSqlJs();
  env = { DB: createD1(new SQL.Database()) };
  await seed(env.DB);
});

describe('the demo', () => {
  it('signs every role in', async () => {
    for (const { id, token } of Object.values(STAFF)) assert.equal((await call('state', { token })).me, id);
  });
  it('shows the kitchen an order that waits', async () => {
    const { orders } = await call('state', { token: STAFF.restaurant.token });
    assert.equal(Object.values(orders).filter(o => o.status === 'new').length, 1);
  });
  it('carries an order from the cart to the doorstep', async () => {
    const order = {
      pid: 'r1',
      mode: 'delivery',
      name: 'Alex',
      phone: '+49 30 23125 900',
      addr: 'Gartenweg 14',
    };
    const { id } = await call('order', { body: { ...order, items: [{ id: 'clas', n: 2 }] } });
    await step(id, { status: 'cooking', eta: 20 }, 'restaurant');
    const { orders } = await call('state', { token: STAFF.courier.token });
    assert.equal(orders[id].free, true, 'the courier uses the same browser and still sees a free order');
    await step(id, { courier: 'c1' }, 'courier');
    await step(id, { status: 'ready' }, 'restaurant');
    await step(id, { status: 'onway' }, 'courier');
    assert.equal((await step(id, { paid: true, status: 'done' }, 'courier')).status, 200);
    assert.equal((await call('state')).orders[id].status, 'done');
  });
  it('starts over with a clean town', async () => {
    const SQL = await initSqlJs();
    const second = { DB: createD1(new SQL.Database()) };
    await seed(second.DB);
    const response = await worker.fetch(new Request('https://demo.test/api/state'), second, {
      waitUntil() {},
    });
    assert.equal(response.status, 200);
  });
  it('rolls a failed batch back', async () => {
    const insert = key => env.DB.prepare('INSERT INTO slots VALUES(?,?)').bind(key, 'x');
    await assert.rejects(env.DB.batch([insert('a'), insert('b'), insert('a')]));
    assert.equal(await env.DB.prepare("SELECT k FROM slots WHERE k='b'").first(), null);
  });
});
