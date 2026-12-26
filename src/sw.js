/* Offline: the shell of every app opens from the phone and updates quietly. */
const V = 'multi-' + __BUILD__,
  ROLES = ['', 'courier/', 'driver/', 'restaurant/', 'taxi/', 'partner/', 'admin/'],
  SHELL = __SHELL__;
self.addEventListener('install', e =>
  e.waitUntil(
    caches
      .open(V)
      .then(c => c.addAll(['/', ...SHELL]))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener('activate', e =>
  e.waitUntil(
    caches
      .keys()
      .then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x))))
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  const nav = e.request.mode === 'navigate',
    key = nav ? '/' + (ROLES.find(r => r && u.pathname.startsWith('/' + r.slice(0, -1))) || '') : e.request;
  e.respondWith(
    caches.open(V).then(async c => {
      const hit = await c.match(key),
        net = fetch(e.request).then(r => {
          if (r.ok && !r.redirected) c.put(key, r.clone());
          return r;
        });
      if (nav)
        return Promise.race([net, new Promise((_, no) => setTimeout(no, 2500))]).catch(() => hit || net); // A fresh page, or the saved one when the connection is poor
      if (hit) {
        net.catch(() => {});
        return hit;
      }
      return net;
    }),
  );
});
// The push arrives empty; the text comes from our own server
self.addEventListener('push', e =>
  e.waitUntil(
    (async () => {
      let n = { text: 'Есть новости по заказу', url: '/' };
      try {
        const s = await self.registration.pushManager.getSubscription(),
          h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s.endpoint)))]
            .map(x => x.toString(16).padStart(2, '0'))
            .join('');
        n = await (await fetch('/api/note?e=' + h)).json();
      } catch {}
      await self.registration.showNotification('Мульти', {
        body: n.text,
        icon: '/icons/client-192.png',
        badge: '/icons/badge.png',
        tag: n.text,
        data: n.url,
        vibrate: [200, 100, 200],
        requireInteraction: true,
      });
    })(),
  ),
);
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    (async () => {
      const u = new URL(e.notification.data || '/', location.origin),
        l = await clients.matchAll({ type: 'window' }),
        w = l.find(c => new URL(c.url).pathname === u.pathname);
      if (w) {
        await w.focus();
        return w.navigate(u.href).catch(() => {});
      }
      return clients.openWindow(u.href);
    })(),
  );
});
