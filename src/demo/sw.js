/*
 * The demo without a server: the same Cloudflare worker runs in the visitor's service worker,
 * with SQLite in WebAssembly instead of D1. Four phones on one page share this database.
 */
import initSqlJs from 'sql.js';
import worker from '../server/index.js';
import { DBX } from '../server/db.js';
import { base, serve } from '../sw/shell.js';
import { createD1 } from './d1.js';
import { moveEveryone } from './movement.js';
import { seed } from './seed.js';
import * as storage from './storage.js';

const start = async () => {
  const SQL = await initSqlJs({ locateFile: () => base() + 'sql-wasm.wasm' });
  const db = new SQL.Database(await storage.load());
  const DB = createD1(db, () => storage.saveSoon(() => db.export()));
  await seed(DB);
  return { DB, POLL_TRIES: 5 };
};

let ready;
const environment = () => {
  ready ||= start();
  ready.catch(() => (ready = null));
  return ready;
};

const answer = async (event, path) => {
  const env = await environment();
  if (path.startsWith('api/state')) await moveEveryone(DBX(env.DB));
  // The worker expects to live at the root of its own domain
  const { method, headers } = event.request;
  const body = method === 'GET' ? undefined : await event.request.arrayBuffer();
  const request = new Request(new URL('/' + path, self.location.origin), { method, headers, body });
  return worker.fetch(request, env, { waitUntil: promise => promise.catch(() => {}) });
};

const broken = error => {
  console.error(error);
  return Response.json({ error: 'The demo stopped. Press Start over or reload the page.' }, { status: 500 });
};

self.addEventListener('fetch', event => {
  const { url, method } = event.request;
  if (!url.startsWith(base())) return;
  const path = url.slice(base().length);
  if (/^(api|photos)\//.test(path)) event.respondWith(answer(event, path).catch(broken));
  else if (method === 'GET') event.respondWith(serve(event.request));
});

self.addEventListener('message', event => {
  if (event.data !== 'reset') return;
  event.waitUntil(
    storage.clear().then(() => {
      ready = null;
      event.ports[0]?.postMessage('ready');
    }),
  );
});
