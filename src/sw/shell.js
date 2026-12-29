/* Offline shell: every app opens from the phone and updates quietly. Shared by the live app and the demo. */
const CACHE = 'multi-' + __BUILD__;
const ROLES = ['courier/', 'driver/', 'restaurant/', 'taxi/', 'partner/', 'admin/'];
const PATIENCE = 2500;
const base = () => self.registration.scope;

const install = async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(['', ...__SHELL__].map(path => base() + path));
  await self.skipWaiting();
};

const activate = async () => {
  const old = (await caches.keys()).filter(key => key.startsWith('multi-') && key !== CACHE);
  await Promise.all(old.map(key => caches.delete(key)));
  await self.clients.claim();
};

const save = async (cache, key, request) => {
  const response = await fetch(request);
  if (response.ok && !response.redirected) await cache.put(key, response.clone());
  return response;
};

// Pages: fresh from the network, or the saved copy when the connection is poor. Files: saved copy first
const serve = async request => {
  const cache = await caches.open(CACHE);
  if (request.mode !== 'navigate') {
    const hit = await cache.match(request);
    const fresh = save(cache, request, request);
    if (!hit) return fresh;
    fresh.catch(() => {});
    return hit;
  }
  const path = request.url.slice(base().length);
  const key = base() + (ROLES.find(role => path.startsWith(role.slice(0, -1))) || '');
  const fresh = save(cache, key, request);
  const late = new Promise((_, no) => setTimeout(no, PATIENCE));
  return Promise.race([fresh, late]).catch(async () => (await cache.match(key)) || fresh);
};

self.addEventListener('install', event => event.waitUntil(install()));
self.addEventListener('activate', event => event.waitUntil(activate()));

export { base, serve };
