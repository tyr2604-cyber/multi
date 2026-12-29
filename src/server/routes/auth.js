/* Sign-in for staff: a phone number and a six-digit PIN. Customers never sign in. */
import * as TK from '../../shared/rules.js';
import { limit } from '../db.js';
import { one } from '../catalogue.js';
import { E, sha } from '../util.js';
import { mkPin, okId, okPin, phone, pinMatches, str } from '../validate.js';

const QUARTER_HOUR = 9e5;

// First visit of the owner: a one-time code printed by the build creates the administrator
async function setup(c, body) {
  await limit(c.D, 'set' + c.ip, 8, QUARTER_HOUR);
  if (await c.D.meta('admin')) throw E(403, 'The administrator has already been created');
  if ((await sha(str(body.code, 40, 'code').toUpperCase())) !== __SETUP_HASH__)
    throw E(403, 'The code did not match');
  const pin = JSON.stringify(await mkPin(okPin(body.pin)));
  const saved = await c.D.q("INSERT OR IGNORE INTO meta VALUES('admin',?)", pin).run();
  if (!saved.meta.changes) throw E(403, 'The administrator has already been created');
  return { token: await c.openSession('admin') };
}

async function findAdmin(c) {
  await limit(c.D, 'pin-admin' + c.ip, 6, QUARTER_HOUR);
  await limit(c.D, 'all-admin', 30, QUARTER_HOUR);
  return { id: 'admin', secret: JSON.parse((await c.D.meta('admin')) || 'null') };
}

async function findPartner(c, body) {
  const kinds = Object.hasOwn(TK.ROUTE_KINDS, body.route) && TK.ROUTE_KINDS[body.route];
  if (!kinds) throw E(400, 'Invalid request');
  const digits = TK.tel9(body.phone);
  if (digits.length < 9) throw E(400, 'Check the phone number');
  await limit(c.D, 'pin' + digits + c.ip, 6, QUARTER_HOUR);
  await limit(c.D, 'all' + digits, 30, QUARTER_HOUR);
  for (const [id, secret] of Object.entries(await c.D.docs("col='pins' AND a=?", digits))) {
    const p = await one(c.D, id);
    if (!p || !kinds.includes(p.kind)) continue;
    if (p.blocked) throw E(403, 'The administrator has closed your access');
    return { id, secret };
  }
  return {};
}

async function login(c, body) {
  await limit(c.D, 'ip' + c.ip, 40, QUARTER_HOUR);
  if (!/^\d{6}$/.test(body.pin || '')) throw E(400, 'The PIN has 6 digits');
  const { id, secret } = body.route === 'admin' ? await findAdmin(c) : await findPartner(c, body);
  if (!(await pinMatches(body.pin, secret))) throw E(403, 'The phone number or PIN did not match');
  return { token: await c.openSession(id), id };
}

async function logout(c) {
  if (c.token) await c.D.q("DELETE FROM docs WHERE col='ses' AND id=?", await sha(c.token)).run();
}

// Staff change their own PIN; the administrator changes his own or issues access to a partner
async function changePin(c, body) {
  const { D, me } = c;
  if (!me) throw E(403, 'Not allowed');
  okPin(body.pin);
  const current = await sha(c.token);
  if (body.id === 'admin' || (me.id === 'admin' && !body.id)) {
    c.requireAdmin();
    await D.run([
      D.q("UPDATE meta SET v=? WHERE k='admin'", JSON.stringify(await mkPin(body.pin))),
      D.q("DELETE FROM docs WHERE col='ses' AND a='admin' AND id<>?", current),
    ]);
    return;
  }
  const id = me.id === 'admin' ? body.id : me.id;
  const p = okId(id) && (await one(D, id));
  if (!p) throw E(404, 'Partner not found');
  const number = me.id === 'admin' && body.phone ? phone(body.phone) : p.phone;
  const digits = TK.tel9(number);
  if (digits.length < 9) throw E(400, 'Enter the phone number first');
  for (const other of Object.keys(await D.docs("col='pins' AND a=?", digits)))
    if (other !== id && (await one(D, other))?.kind === p.kind)
      throw E(409, 'This number belongs to another workspace');
  const { _rev, ...saved } = (await D.get('partners', id)) || {};
  await D.run([
    D.put('pins', id, await mkPin(body.pin), { a: digits }),
    D.put('partners', id, { ...saved, phone: number }),
    D.q("DELETE FROM docs WHERE col='ses' AND a=? AND id<>?", id, current),
  ]);
}

export { changePin, login, logout, setup };
