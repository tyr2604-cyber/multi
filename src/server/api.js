/* Request pipeline: identify the caller, read the body, run one handler, wake every waiting screen. */
import { DBX, prepareSchema } from './db.js';
import { DAY, E, rid, sha } from './util.js';
import { okId } from './validate.js';
import { getConf, one } from './catalogue.js';
import { push, subsOf } from './push.js';
import * as auth from './routes/auth.js';
import * as applications from './routes/applications.js';
import * as orders from './routes/orders.js';
import * as records from './routes/records.js';
import * as live from './routes/live.js';
import * as privacy from './routes/privacy.js';

const GET = { state: live.state, wait: live.wait, vapid: live.vapidKey, note: live.note };

// `changes: true` bumps the shared version, so long-polling screens reload their state
const POST = {
  setup: { run: auth.setup, changes: true },
  login: { run: auth.login, anonymous: true },
  logout: { run: auth.logout },
  pin: { run: auth.changePin, changes: true },
  apply: { run: applications.apply, changes: true },
  decide: { run: applications.decide, changes: true },
  order: { run: orders.create, changes: true },
  write: { run: records.write, changes: true },
  photo: { run: records.uploadPhoto, binary: true },
  sub: { run: live.subscribe },
  pos: { run: live.position },
  forget: { run: privacy.forget, changes: true },
};

const MAX_JSON = 3e5;

async function identify(D, token) {
  if (!token) return null;
  const session = await D.get('ses', await sha(token));
  if (!session || session.till < Date.now()) return null;
  if (session.id === 'admin') return { id: 'admin' };
  const p = await one(D, session.id);
  return p && !p.blocked ? { id: session.id, p } : null;
}

const parse = text => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

async function readJson(req) {
  if (+(req.headers.get('content-length') || 0) > MAX_JSON) throw E(413, 'The request is too large');
  const text = await req.text();
  if (text.length > MAX_JSON) throw E(413, 'The request is too large');
  const body = parse(text);
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw E(400, 'Invalid request');
  return body;
}

async function api(name, req, env, ctx) {
  await prepareSchema(env.DB);
  const D = DBX(env.DB);
  const url = new URL(req.url);
  const clientId = req.headers.get('x-client');
  const token = (req.headers.get('authorization') || '').replace('Bearer ', '');
  const post = Object.hasOwn(POST, name) ? POST[name] : null;
  const get = Object.hasOwn(GET, name) ? GET[name] : null;
  if (!post && !get) throw E(404, 'No such request');

  const me = await identify(D, token);
  if (token && !me && !post?.anonymous) throw E(401, 'Sign in again');

  const c = {
    D,
    env,
    req,
    url,
    me,
    token,
    // The database stores only a hash of the anonymous customer id
    cid: okId(clientId) ? await sha(clientId) : '',
    // Attempt limits need to tell addresses apart, not to know them: a daily hash is enough
    ip: (
      await sha(`${new Date().toISOString().slice(0, 10)} ${req.headers.get('cf-connecting-ip') || 'local'}`)
    ).slice(0, 16),
    conf: () => getConf(D),
    requireAdmin() {
      if (me?.id !== 'admin') throw E(403, 'Administrator only');
    },
    async openSession(id) {
      const fresh = rid(32);
      await D.put('ses', await sha(fresh), { id, till: Date.now() + 60 * DAY }, { a: id }).run();
      return fresh;
    },
    later: promise => ctx.waitUntil(promise.catch(console.error)),
    // Notifications go out after the response; `field` is 'a' for staff and 'b' for customers
    notify(field, ids, text, path) {
      const send = async () => push(D, url.origin, await subsOf(D, field, ids), text, path);
      ctx.waitUntil(send().catch(console.error));
    },
  };

  if (get) return get(c);
  if (req.method !== 'POST') throw E(405, 'POST only');
  const result = await post.run(c, post.binary ? null : await readJson(req));
  if (post.changes) await D.bump();
  return result || {};
}

export { api };
