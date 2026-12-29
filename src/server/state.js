import { PARTNERS } from '../shared/partners.js';
import { DAY } from './util.js';
import { getConf, partners } from './catalogue.js';
import * as TK from '../shared/rules.js';

// Everyone receives only their own data
const PUB = ['name', 'phone', 'car', 'plate', 'color', 'move', 'kind', 'photo'];
async function state(D, me, cid) {
  const since = Date.now() - 60 * DAY,
    conf = await getConf(D),
    P = await partners(D),
    who = me?.id,
    k = me?.p?.kind,
    orders = {},
    add = (l, f) => {
      for (const [id, o] of Object.entries(l)) {
        const { cid: c, _rev, ...x } = o;
        if (c === cid) x.mine = true;
        orders[id] ??= f ? f(x) : x;
      }
    };
  // A work app shows only work: a courier may order dinner from the same phone
  if (cid && !me) add(await D.docs("col='orders' AND b=? ORDER BY ts DESC LIMIT 60", cid));
  if (who === 'admin') add(await D.docs("col='orders' AND ts>? ORDER BY ts DESC LIMIT 500", since));
  else if (k === 'courier' || k === 'driver') {
    add(await D.docs("col='orders' AND c=? AND ts>? ORDER BY ts DESC LIMIT 300", who, since));
    // A free order is visible without the name, phone number and exact address
    if (me.p.online)
      add(
        Object.fromEntries(
          Object.entries(
            await D.docs(
              k === 'driver'
                ? "col='orders' AND s='new' AND ts>? LIMIT 100"
                : "col='orders' AND s IN('cooking','ready') AND ts>? LIMIT 100",
              Date.now() - DAY,
            ),
          ).filter(
            ([, o]) =>
              !o.courier &&
              !o.self &&
              (k === 'driver' ? o.mode === 'ride' && (!me.p.co || me.p.co === o.pid) : o.mode === 'delivery'),
          ),
        ),
        o => ({
          ...o,
          name: '',
          phone: '',
          addr: '',
          note: '',
          free: true,
          to: o.to && { lat: +o.to.lat.toFixed(2), lng: +o.to.lng.toFixed(2), text: '' },
        }),
      );
  } else if (who) add(await D.docs("col='orders' AND a=? AND ts>? ORDER BY ts DESC LIMIT 300", who, since));
  const pays = new Set(
      Object.values(orders)
        .filter(o => o.mine)
        .map(o => o.pid),
    ),
    team = new Set(
      Object.values(orders)
        .map(o => o.courier)
        .filter(Boolean),
    ),
    pos = {},
    pub = {};
  for (const [id, p] of Object.entries(P)) {
    const { pay, settled, rate, ...x } = p,
      boss = who === 'admin' || id === who,
      base = PARTNERS.find(b => b.id === id);
    if (boss) pub[id] = p;
    else if (['courier', 'driver'].includes(p.kind)) {
      if (team.has(id) || (k === 'taxi' && p.co === who))
        pub[id] = Object.fromEntries(['co', 'online', ...PUB].filter(f => f in p).map(f => [f, p[f]]));
    } else if (!p.blocked && (conf.demo || !p.demo)) pub[id] = pays.has(id) ? { ...x, pay } : x;
    if (pub[id] && base) {
      const d = {};
      for (const f in pub[id]) if (pub[id][f] !== base[f]) d[f] = pub[id][f];
      if (Object.keys(d).length || boss) pub[id] = d;
      else delete pub[id];
    }
  }
  const watch =
    who === 'admin'
      ? Object.entries(P)
          .filter(([, p]) => p.online)
          .map(([i]) => i)
      : [
          ...new Set(
            Object.values(orders)
              .filter(o => o.courier && !TK.closed(o))
              .map(o => o.courier),
          ),
        ];
  if (watch.length)
    Object.assign(
      pos,
      await D.docs(
        `col='pos' AND id IN (${watch
          .slice(0, 80)
          .map(() => '?')
          .join()})`,
        ...watch.slice(0, 80),
      ),
    );
  const hideDemo = conf.demo ? [] : PARTNERS.filter(p => p.demo).map(p => p.id),
    off = Object.entries(P)
      .filter(([, p]) => p.blocked)
      .map(([i]) => i);
  const reviews = Object.values(await D.docs("col='reviews' ORDER BY ts DESC LIMIT 400")).map(
    ({ _rev, ...r }) => r,
  );
  const busy = (await D.all('SELECT k FROM slots WHERE k > ? LIMIT 2000', '')).map(r => r.k);
  const apps =
    who === 'admin'
      ? await D.docs("col='apps' ORDER BY ts DESC LIMIT 200")
      : cid
        ? await D.docs("col='apps' AND b=? ORDER BY ts DESC LIMIT 5", cid)
        : {};
  for (const a of Object.values(apps)) {
    delete a.pin;
    delete a._rev;
    delete a.cid;
  }
  return {
    ver: await D.meta('ver'),
    me: who || null,
    setup: !(await D.meta('admin')),
    partners: pub,
    hide: who === 'admin' ? [] : [...hideDemo, ...off],
    orders,
    pos,
    conf,
    busy,
    reviews,
    apps,
  };
}

export { state };
