/* Everything that keeps open screens current: state, long polling, push and positions. */
import { limit } from '../db.js';
import { PUSH_HOSTS, vapid } from '../push.js';
import { state as buildState } from '../state.js';
import { E, sha } from '../util.js';
import { okId, pt } from '../validate.js';

const POLL_TRIES = 14;
const POLL_PAUSE = 1800;

const state = c => buildState(c.D, c.me, c.cid);

// Answers as soon as anything changes, otherwise after about 25 seconds
async function wait(c) {
  const known = c.url.searchParams.get('v');
  let ver;
  for (let i = 0; i < (c.env.POLL_TRIES || POLL_TRIES); i++) {
    ver = await c.D.meta('ver');
    if (ver !== known) break;
    await new Promise(done => setTimeout(done, POLL_PAUSE));
  }
  return { ver };
}

const vapidKey = async c => ({ key: (await vapid(c.D)).pub });

// A push carries no data; the service worker asks for the text with the hash of its own endpoint
async function note(c) {
  const id = c.url.searchParams.get('e');
  const saved = okId(id) && (await c.D.get('subs', id));
  return {
    text: (saved && saved.text) || 'There is news about your order',
    url: (saved && saved.url) || '/',
  };
}

async function subscribe(c, { endpoint }) {
  let url;
  try {
    url = new URL(endpoint);
  } catch {
    throw E(400, 'Invalid subscription');
  }
  if (url.protocol !== 'https:' || !PUSH_HOSTS.test(url.hostname) || endpoint.length > 1000)
    throw E(400, 'This browser is not supported yet');
  await limit(c.D, 'sub' + c.ip, 30, 36e5);
  const keys = { a: c.me?.id || null, b: c.cid };
  await c.D.put('subs', await sha(endpoint), { ep: endpoint }, keys).run();
}

// Moving cars do not bump the version: that would wake every phone in town every few seconds
async function position(c, body) {
  if (!['courier', 'driver'].includes(c.me?.p?.kind)) throw E(403, 'Not allowed');
  const { lat, lng } = pt(body, 1);
  await c.D.put('pos', c.me.id, { lat, lng, t: Date.now() }).run();
}

export { note, position, state, subscribe, vapidKey, wait };
