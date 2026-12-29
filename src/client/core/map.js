/* Map: Leaflet and OpenStreetMap. Tiles, address search and routes are free and need no keys. */
import { markup } from './markup.js';
import { Store } from './store.js';
import * as SC from './vehicles.js';
import * as UI from './ui.js';
import { F, S, acts, esc, hooks, ico, need, open } from './ui.js';
import { LANG } from './i18n.js';

const GERMANY = { lat: 51.1634, lng: 10.4477 };
const center = () => Store.conf().center || GERMANY;
let lib;
const load = () =>
  (lib ||= new Promise((ok, no) => {
    const c = document.createElement('link');
    c.rel = 'stylesheet';
    c.href = 'vendor/leaflet.css';
    document.head.append(c);
    const s = document.createElement('script');
    s.src = 'vendor/leaflet.js';
    s.onload = ok;
    s.onerror = () => {
      lib = null;
      no();
    };
    document.head.append(s);
  }));
// Markers: a from, b to, me, car and bike in motion
const ICON = {
  a: '<b class="mk a"></b>',
  b: '<b class="mk b"></b>',
  me: '<b class="mk me"></b>',
  car: `<svg class="mk car" viewBox="-70 -72 150 88">${SC.car('#ffcf1a', 1)}</svg>`,
  bike: `<svg class="mk car" viewBox="-46 -78 100 92">${SC.scooter()}</svg>`,
  home: '<b class="mk shop"></b>',
};
const box = (key, pts, o = {}) =>
  markup`
    <div class="lmap ${o.cls || ''}" data-k="map-${esc(key)}" data-m="${esc(JSON.stringify({ pts: pts.filter(p => p && p.lat), route: !!o.route }))}">
      <p>Loading the map…</p>
    </div>
  `;
const routes = {};
async function route(a, b) {
  const k = [a.lat, a.lng, b.lat, b.lng].map(x => (+x).toFixed(4)).join();
  if (!routes[k])
    routes[k] = fetch(
      `https://router.project-osrm.org/route/v1/driving/${a.lng},${a.lat};${b.lng},${b.lat}?overview=full&geometries=geojson`,
    )
      .then(r => r.json())
      .then(j => j.routes[0].geometry.coordinates.map(c => [c[1], c[0]]))
      .catch(() => {
        setTimeout(() => delete routes[k], 60000);
        return null;
      });
  return routes[k];
}
const all = new Set();
const make = (el, opt) => {
  el.innerHTML = '';
  const m = L.map(el, {
    zoomControl: false,
    attributionControl: true,
    zoomAnimation: false,
    inertia: false,
    ...opt,
  });
  m.attributionControl.setPrefix(false);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(m);
  all.add(el);
  el._m = m;
  new ResizeObserver(() => el.isConnected && m._mapPane && m.invalidateSize()).observe(el);
  return m;
};
async function sync() {
  for (const el of all)
    if (!el.isConnected) {
      el._m.stop().off().remove();
      all.delete(el);
    }
  const els = [...document.querySelectorAll('.lmap[data-m]')];
  if (!els.length) return;
  try {
    await load();
  } catch {
    els.forEach(e => (e.innerHTML = '<p>The map did not load. Check your internet connection.</p>'));
    return;
  }
  for (const el of els) {
    if (!el.isConnected || el._was === el.dataset.m) continue;
    const first = !el._m,
      d = JSON.parse(el.dataset.m),
      m = el._m || make(el, { dragging: !L.Browser.mobile, scrollWheelZoom: false }),
      old = el._pts || {},
      now = {};
    el._was = el.dataset.m;
    d.pts.forEach((p, i) => {
      const id = p.i + (p.id || i);
      now[id] =
        old[id] ||
        L.marker([p.lat, p.lng], {
          icon: L.divIcon({
            className: '',
            html: ICON[p.i] || ICON.b,
            iconSize: [40, 40],
            iconAnchor: p.i === 'b' || p.i === 'a' ? [20, 36] : [20, 20],
          }),
          interactive: !!p.t,
        }).addTo(m);
      now[id].setLatLng([p.lat, p.lng]);
      if (p.t) now[id].bindTooltip(String(p.t).replace(/[<>&]/g, ''));
    });
    for (const id in old) if (!now[id]) old[id].remove();
    el._pts = now;
    const sig = d.pts
        .filter(p => !['car', 'bike', 'me'].includes(p.i))
        .map(p => p.lat + ',' + p.lng)
        .join(';'),
      fit = l => m.fitBounds(L.latLngBounds(l).pad(0.22), { maxZoom: 16, animate: false });
    if (first || el._sig !== sig) {
      el._sig = sig;
      if (d.pts.length > 1) fit(d.pts.map(p => [p.lat, p.lng]));
      else
        m.setView(
          d.pts[0] ? [d.pts[0].lat, d.pts[0].lng] : [center().lat, center().lng],
          d.pts[0] ? 15 : Store.conf().center ? 13 : 6,
        );
      el._line?.remove();
      const A = d.pts.find(p => p.i === 'a' || p.i === 'home'),
        B = d.pts.find(p => p.i === 'b');
      if (d.route && A && B) {
        el._line = L.polyline(
          [
            [A.lat, A.lng],
            [B.lat, B.lng],
          ],
          { color: '#ff4a3d', weight: 5, opacity: 0.8, dashArray: '2 10', lineCap: 'round' },
        ).addTo(m);
        route(A, B).then(r => {
          if (r && el.isConnected && el._sig === sig) {
            el._line.setStyle({ dashArray: null }).setLatLngs(r);
            fit(r);
          }
        });
      }
    }
  }
}

const locate = () =>
  new Promise((ok, no) =>
    navigator.geolocation
      ? navigator.geolocation.getCurrentPosition(
          p => ok({ lat: p.coords.latitude, lng: p.coords.longitude }),
          e =>
            no(
              Object.assign(
                Error(
                  e.code === 1
                    ? 'Location access is blocked. Allow it in settings or search for the address.'
                    : 'Could not find your location. Search for the address.',
                ),
                { user: 1 },
              ),
            ),
          { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 },
        )
      : no(Object.assign(Error('This browser cannot detect location'), { user: 1 })),
  );
const lang = () => (LANG === 'de' ? 'de,en' : 'en,de');
const short = a =>
  [a.road || a.pedestrian || a.footway || a.neighbourhood || a.suburb, a.house_number]
    .filter(Boolean)
    .join(', ');
const reverse = async p => {
  try {
    const j = await (
      await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${p.lat}&lon=${p.lng}&accept-language=${lang()}`,
      )
    ).json();
    return short(j.address || {}) || (j.display_name || '').split(',').slice(0, 2).join(',');
  } catch {
    return '';
  }
};
const search = async (q, city) => {
  const c = Store.conf().center,
    near =
      c && !city
        ? `&viewbox=${c.lng - 0.4},${c.lat + 0.3},${c.lng + 0.4},${c.lat - 0.3}&bounded=1`
        : '&countrycodes=de,at,ch,lu,li';
  const j = await (
    await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&accept-language=${lang()}${near}&q=${encodeURIComponent(q)}`,
    )
  ).json();
  return j.map(x => ({
    lat: +x.lat,
    lng: +x.lon,
    text: city
      ? x.display_name.split(',').slice(0, 3).join(',')
      : short(x.address || {}) || x.display_name.split(',').slice(0, 2).join(','),
    sub: x.display_name,
  }));
};

// Choosing a point: the pin stays in the centre, the map moves
let pick;
function choose(title, start, done, city) {
  pick = { title, done, city, at: start?.lat ? { ...start } : null, res: [] };
  F.pq = '';
  open(
    () =>
      markup`
        <h2>${title}</h2>
        <form class="row pf">
          <input id="f-pq" data-f="pq" value="${esc(F.pq)}" placeholder="${city ? 'City name' : 'Street and building'}" aria-label="Address" autocomplete="off" enterkeyhint="search">
          <button class="btn small" type="submit" data-a="pfind">Find</button>
        </form>
        ${
          pick.res.length
            ? markup`
          <div class="cmp">
            ${pick.res.map((r, i) => `<button data-a="pset" data-v="${i}"><b>${esc(r.text)}</b><small>${esc(r.sub)}</small></button>`).join('')}
          </div>
        `
            : pick.none
              ? '<p class="mute">Not found. Refine the address or move the map.</p>'
              : ''
        }
        <div class="lmap pick" data-k="pick"></div>
        <p class="ptxt">
          <b>
            ${pick.at?.text ? esc(pick.at.text) : 'Move the map under the pin'}
          </b>
        </p>
        <div class="row">
          ${city ? '' : `<button class="btn lite" data-a="pme">${ico('pin')}<span>Where am I</span></button>`}
          <button class="btn hot grow" data-a="pok">Ready</button>
        </div>
      `,
  );
  setTimeout(mount, 120);
}
let deb;
async function mount() {
  const el = document.querySelector('.lmap.pick');
  if (!el || el._m) return;
  try {
    await load();
  } catch {
    return;
  }
  if (!el.isConnected || el._m) return;
  const c = pick.at || center(),
    m = make(el, {});
  el.insertAdjacentHTML('beforeend', '<i class="aim"></i>');
  m.setView([c.lat, c.lng], pick.at ? 16 : pick.city || !Store.conf().center ? 6 : 13);
  m.on('dragend zoomend', () => {
    if (m._quiet) {
      m._quiet = 0;
      return;
    }
    const p = m.getCenter(),
      at = (pick.at = { lat: +p.lat.toFixed(6), lng: +p.lng.toFixed(6), text: '' });
    clearTimeout(deb);
    if (!pick.city)
      deb = setTimeout(async () => {
        const t = await reverse(at);
        if (pick.at === at) {
          at.text = t || 'Point on the map';
          UI.draw();
        }
      }, 700);
  });
}
const jump = p => {
  pick.at = p;
  pick.res = [];
  const m = document.querySelector('.lmap.pick')?._m;
  if (m) {
    m._quiet = 1;
    m.setView([p.lat, p.lng], pick.city ? 12 : 17, { animate: false });
    setTimeout(() => (m._quiet = 0), 300);
  }
};
Object.assign(acts, {
  pfind: async () => {
    need(F.pq?.trim(), 'Enter an address', 'pq');
    document.activeElement?.blur();
    try {
      pick.res = await search(F.pq.trim(), pick.city);
    } catch {
      need(0, 'Address search is not responding. Move the map.');
    }
    pick.none = !pick.res.length;
    if (pick.res.length === 1) jump(pick.res[0]);
  },
  pset: i => jump(pick.res[i]),
  pme: async () => {
    const p = await locate();
    p.text = (await reverse(p)) || 'My location';
    jump(p);
  },
  pok: async () => {
    need(pick.at, 'Choose a place on the map');
    const p = pick.at;
    if (!p.text && !pick.city) p.text = (await reverse(p)) || 'Point on the map';
    S.sheet = null;
    await pick.done({ lat: p.lat, lng: p.lng, text: String(p.text || F.pq || '').slice(0, 110) });
  },
});
const nav = (p, addr) =>
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent(p?.lat ? `${p.lat},${p.lng}` : [Store.conf().city, addr].filter(Boolean).join(', '));
hooks.after = sync;

export { box, choose, locate, nav, reverse };
