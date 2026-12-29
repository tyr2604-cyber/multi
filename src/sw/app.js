/* Service worker of the live app: offline shell and notifications. */
import { sha } from '../server/util.js';
import { base, serve } from './shell.js';

const NEWS = { text: 'There is news about your order', url: '/' };

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(base())) return;
  if (request.url.startsWith(base() + 'api/')) return;
  event.respondWith(serve(request));
});

// A push arrives empty: message texts never pass through Google, Apple or Mozilla
const readNote = async () => {
  try {
    const { endpoint } = await self.registration.pushManager.getSubscription();
    return await (await fetch(`${base()}api/note?e=${await sha(endpoint)}`)).json();
  } catch {
    return NEWS;
  }
};

self.addEventListener('push', event =>
  event.waitUntil(
    readNote().then(note =>
      self.registration.showNotification('MULTI', {
        body: note.text,
        icon: base() + 'icons/client-192.png',
        badge: base() + 'icons/badge.png',
        tag: note.text,
        data: note.url,
        vibrate: [200, 100, 200],
        requireInteraction: true,
      }),
    ),
  ),
);

const openApp = async path => {
  const target = new URL(String(path || '/').replace(/^\//, ''), base());
  const windows = await self.clients.matchAll({ type: 'window' });
  const known = windows.find(w => new URL(w.url).pathname === target.pathname);
  if (!known) return self.clients.openWindow(target.href);
  await known.focus();
  return known.navigate(target.href).catch(() => {});
};

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(openApp(event.notification.data));
});
