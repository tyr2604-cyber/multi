/* Link to the server: one state per screen, long polling instead of constant requests, a catalogue copy for offline use. */
import { PARTNERS } from '../../shared/partners.js';
import * as TK from '../../shared/rules.js';
import { os, standalone } from './platform.js';

const Store = (() => {
  const D = {
    partners: {},
    apps: {},
    orders: {},
    conf: {},
    pos: {},
    busy: [],
    reviews: [],
    hide: [],
    ver: '',
    setup: false,
  };
  const subs = [],
    ls = {
      get(k, d) {
        try {
          return JSON.parse(localStorage.getItem('tk-' + k)) ?? d;
        } catch {
          return d;
        }
      },
      remove(k) {
        try {
          localStorage.removeItem('tk-' + k);
        } catch {}
      },
      set(k, v) {
        try {
          localStorage.setItem('tk-' + k, JSON.stringify(v));
        } catch {}
      },
    };
  const rnd = n =>
    Array.from(
      crypto.getRandomValues(new Uint8Array(n)),
      b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31],
    ).join('');
  let cid = ls.get('cid');
  if (!cid) ls.set('cid', (cid = rnd(26)));
  // Every app has its own sign-in: one phone can be both a customer and a courier
  const ROLE = document.querySelector('meta[name="tk-role"]')?.content || '',
    SK = 'ses-' + ROLE;
  let ses = ROLE ? ls.get(SK, null) : null,
    t;
  const emit = () => {
    clearTimeout(t);
    t = setTimeout(() => subs.forEach(f => f()), 30);
  };
  const say = (m, code) => Object.assign(Error(m), { user: true, code });

  let memo, memoOf; // The partner list is assembled once per update
  const partners = () => {
    if (memo && memoOf === D.partners) return memo;
    const o = {};
    PARTNERS.forEach(x => (o[x.id] = x));
    for (const k in D.partners) o[k] = { ...o[k], ...D.partners[k], id: k };
    memoOf = D.partners;
    const hide = new Set(D.hide);
    return (memo = Object.values(o).filter(p => !hide.has(p.id)));
  };
  const partner = id => partners().find(p => p.id === id);
  const list = m =>
    Object.entries(m)
      .map(([id, x]) => ({ ...x, id }))
      .sort((a, b) => b.ts - a.ts);
  const orders = () => list(D.orders),
    apps = () => list(D.apps);
  const conf = () => ({
    title: 'What do you need today?',
    city: '',
    center: null,
    fee: 10,
    demo: true,
    ...D.conf,
  });
  const reviews = pid => D.reviews.filter(r => r.pid === pid || r.by === pid);
  const busy = (pid, date, time) => {
    const [h, m] = String(time).split(':'),
      s0 = Math.floor((h * 60 + +m) / 30),
      out = new Set();
    D.busy.forEach(k => {
      const [p, d, n, s] = k.split('|');
      if (p === pid && d === date && Math.abs(s - s0) < 4) out.add(+n);
    });
    return [...out];
  };

  async function api(path, body, opt = {}) {
    const h = { 'x-client': cid };
    if (ses?.token) h.authorization = 'Bearer ' + ses.token;
    let r;
    try {
      r = await fetch(
        'api/' + path,
        body instanceof Blob
          ? { method: 'POST', headers: { ...h, 'content-type': body.type }, body }
          : body
            ? {
                method: 'POST',
                headers: { ...h, 'content-type': 'application/json' },
                body: JSON.stringify(body),
              }
            : { headers: h, signal: opt.signal },
      );
    } catch {
      throw say('No connection. Check the internet and try again.', 0);
    }
    const j = await r.json().catch(() => ({}));
    if (r.status === 401 && ses?.token) {
      ses = null;
      ls.set(SK, null);
      emit();
    }
    if (!r.ok) throw say(j.error || 'The server did not respond, please try again', r.status);
    return j;
  }
  let pulling;
  const pull = () =>
    (pulling ||= (async () => {
      try {
        Object.assign(D, await api('state'));
        ls.set('cache', {
          partners: Object.fromEntries(
            Object.entries(D.partners).map(([k, p]) => [k, { ...p, pay: undefined }]),
          ),
          conf: D.conf,
          hide: D.hide,
        });
        emit();
      } finally {
        pulling = null;
      }
    })());
  const refresh = async () => {
    while (pulling) await pulling.catch(() => {});
    await pull();
    stir();
  };

  // Live updates are for people at work or waiting for an order. A check once a minute is enough for the rest
  const busyMe = () =>
    ses || orders().some(o => o.mine && !TK.closed(o)) || apps().some(a => a.status === 'pending');
  let wake;
  const nap = ms =>
    new Promise(r => {
      wake = r;
      setTimeout(r, ms);
    }); // The pause ends as soon as someone signs in or places an order
  const stir = () => {
    if (busyMe()) wake?.();
  };
  // A car or courier on the map: refresh the position even when nothing else has changed
  const moving = () =>
    ROLE === 'admin'
      ? partners().some(p => p.online)
      : !ROLE && orders().some(o => o.mine && o.courier && !TK.closed(o));
  let ac;
  async function loop() {
    let bad = 0;
    for (;;) {
      if (document.hidden && !ses) {
        await new Promise(r => document.addEventListener('visibilitychange', r, { once: true }));
        await pull().catch(() => {});
      }
      try {
        if (busyMe()) {
          ac = new AbortController();
          const { ver } = await api('wait?v=' + encodeURIComponent(D.ver), null, { signal: ac.signal });
          if (ver !== D.ver || moving()) await pull();
        } else {
          await nap(60000);
          if (!document.hidden) await pull();
        }
        bad = 0;
      } catch {
        await nap(Math.min(30000, 2000 * 2 ** bad++));
        if (!D.ver) await pull().catch(() => {});
      }
    }
  }
  const ready = (async () => {
    const c = ls.get('cache', null);
    if (c) Object.assign(D, c);
    emit();
    await pull().catch(() => {});
    loop();
  })();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) pull().then(stir, () => {});
  });
  addEventListener('online', () =>
    pull().then(
      () => wake?.(),
      () => {},
    ),
  );

  const write = async (col, id, patch) => {
    try {
      await api('write', { col, id, patch });
    } finally {
      await refresh().catch(() => {});
    }
  };
  const create = async o => {
    const j = await api('order', o);
    await refresh().catch(() => {});
    return j.id;
  };
  const enter = async j => {
    ses = { id: j.id || 'admin', token: j.token };
    ls.set(SK, ses);
    await refresh();
  };
  const login = async b => enter(await api('login', b)),
    setup = async b => enter(await api('setup', b));
  const logout = async () => {
    await api('logout', {}).catch(() => {});
    ses = null;
    ls.set(SK, null);
    D.orders = {};
    await refresh().catch(() => {});
  };
  const post = async (name, b) => {
    const j = await api(name, b);
    await refresh().catch(() => {});
    return j;
  };
  const newPin = () => {
    for (;;) {
      const p = String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000));
      if (!/(\d)\1\1/.test(p)) return p;
    }
  };

  async function upload(file) {
    // Photos are resized on the phone before upload
    const img = await createImageBitmap(file).catch(() => {
      throw say('Could not open the photo. JPEG, PNG and WebP will work.');
    });
    const k = Math.min(1, 1000 / Math.max(img.width, img.height)),
      cv = document.createElement('canvas');
    cv.width = Math.round(img.width * k);
    cv.height = Math.round(img.height * k);
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    return (await api('photo', await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.8)))).url;
  }
  const photo = u => (/^(\/photos\/[\w.-]+|img\/[\w-]+\.webp)$/.test(u || '') ? u : '');

  // Notifications that arrive while the app is closed
  async function pushOn() {
    if (!('serviceWorker' in navigator) || !('PushManager' in globalThis))
      throw say(
        os === 'ios' && !standalone
          ? 'On iPhone, add the app to the Home Screen first and open it from the icon.'
          : 'This browser cannot send notifications.',
      );
    if ((await Notification.requestPermission()) !== 'granted')
      throw say('Notifications are blocked. Allow them in the browser settings.');
    const reg = await navigator.serviceWorker.ready,
      { key } = await api('vapid');
    const raw = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const s =
      (await reg.pushManager.getSubscription()) ||
      (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: raw }));
    await api('sub', { endpoint: s.endpoint });
    ls.set('push-' + ROLE, 1);
  }
  const pushIs = () => !!ls.get('push-' + ROLE, 0) && globalThis.Notification?.permission === 'granted';

  return {
    ROLE,
    ready,
    ls,
    partners,
    partner,
    apps,
    orders,
    conf,
    reviews,
    busy,
    write,
    create,
    login,
    setup,
    logout,
    post,
    newPin,
    upload,
    photo,
    pushOn,
    pushIs,
    api,
    pull,
    D,
    mine: o => !!o.mine,
    on: f => subs.push(f),
    get ses() {
      return ses;
    },
  };
})();

export { Store };
