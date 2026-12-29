import { getConf, one } from './catalogue.js';
import { num, okId, phone, pt, str } from './validate.js';
import { DAY, E, rid } from './util.js';
import * as TK from '../shared/rules.js';

// Creating an order and moving it forward
const mins = s => {
  const [h, m] = s.split(':');
  return h * 60 + +m;
};
async function makeOrder(D, b, cid) {
  const conf = await getConf(D),
    p = okId(b.pid) && (await one(D, b.pid));
  if (!p || p.blocked || p.closed || ['courier', 'driver'].includes(p.kind) || (p.demo && !conf.demo))
    throw E(400, 'This partner is not available now');
  const modes = { food: ['delivery', 'pickup', 'table'], shop: ['delivery', 'pickup'], taxi: ['ride'] }[
    p.kind
  ] || [p.mode || 'visit'];
  if (!modes.includes(b.mode)) throw E(400, 'This method is not available');
  const o = {
    pid: p.id,
    pname: p.name,
    kind: p.kind,
    mode: b.mode,
    name: str(b.name, 60, 'name'),
    phone: phone(b.phone),
    pay: ['cash', 'transfer'].includes(b.pay) ? b.pay : 'cash',
    note: str(b.note, 300, 'comment'),
    items: [],
    cid,
    status: 'new',
    paid: false,
    ts: Date.now(),
    num: String(1000 + (crypto.getRandomValues(new Uint16Array(1))[0] % 9000)),
    ...(p.demo ? { demo: 1 } : {}),
  };
  if (!o.name) throw E(400, 'Tell us your name');
  if (['delivery', 'pickup'].includes(b.mode) && !TK.openAt(p.hours, TK.cityMinute()))
    throw E(400, 'Closed now. Orders are accepted during opening hours.');
  if (b.mode === 'ride') {
    o.ride = {
      from: pt(b.ride?.from, 1),
      to: pt(b.ride?.to, 1),
      cls: Object.keys(TK.CLASSES).includes(b.ride?.cls) ? b.ride.cls : 'eco',
    };
    o.km = TK.dist(o.ride.from, o.ride.to);
    if (TK.hav(o.ride.from, o.ride.to) < 0.1) throw E(400, 'The points are too close to each other');
    if (o.km > 300) throw E(400, 'Too far for a taxi');
  } else {
    if (!Array.isArray(b.items) || b.items.length > 60) throw E(400, 'Check your cart');
    o.items = b.items.map(l => {
      const i = (p.items || []).find(x => x.id === l.id && !x.hidden);
      if (!i) throw E(400, 'An item has run out, refresh your cart');
      return { id: i.id, name: i.name, price: i.price, n: Math.floor(num(l.n, 1, 100, 'quantity')) };
    });
    if (!o.items.length && b.mode !== 'table') throw E(400, 'Your cart is empty');
  }
  if (b.mode === 'delivery' || b.mode === 'call') {
    o.addr = str(b.addr, 120, 'address');
    o.to = pt(b.to);
    if (!o.addr) throw E(400, 'Enter the address');
    o.from = TK.locOf(p, conf.center);
  }
  if (b.mode === 'delivery') o.cfee = +p.fee || 0; // The courier earns the same whether or not the customer got free delivery
  if (['table', 'visit', 'call'].includes(b.mode)) {
    if (!/^\d{4}-\d\d-\d\d$/.test(b.date) || !/^\d\d:\d\d$/.test(b.time))
      throw E(400, 'Check the day and time');
    o.date = b.date;
    o.time = b.time;
  }
  if (b.mode === 'table' && !TK.openAt(p.hours, mins(o.time)))
    throw E(400, 'Closed at this time, choose another');
  // Staff see that nobody has delivered to this customer yet and call before cooking
  const known = await D.q("SELECT 1 FROM docs WHERE col='orders' AND b=? AND s='done' LIMIT 1", cid).first();
  if (!known) o.fresh = 1;
  o.total = TK.total(p, o); // The price sent by the phone is not used
  if (b.mode === 'delivery' && TK.base(o) < (+p.min || 0)) throw E(400, 'Below the minimum order');
  o.log = [{ s: 'new', t: o.ts }];
  const id = rid(8);
  if (b.mode === 'table') {
    // A reservation takes four half-hours, so two parties never get one table
    o.table = Math.floor(num(b.table, 1, Math.max(1, p.tables || 0), 'table'));
    o.guests = Math.floor(num(b.guests, 1, 12, 'guests'));
    const s0 = Math.floor(mins(o.time) / 30);
    await D.q(
      "DELETE FROM slots WHERE substr(k, instr(k,'|')+1, 10) < ?",
      new Date(Date.now() - DAY).toISOString().slice(0, 10),
    ).run();
    try {
      await D.run(
        [0, 1, 2, 3].map(i =>
          D.q('INSERT INTO slots VALUES(?,?)', [p.id, o.date, o.table, s0 + i].join('|'), id),
        ),
      );
    } catch {
      throw E(409, 'Someone has just taken this table, choose another');
    }
  }
  await D.put('orders', id, o, { ts: o.ts, a: o.pid, b: cid, s: 'new' }).run();
  return [id, o];
}
function patchOrder(o, patch, me, cid) {
  const who = me?.id,
    P = me?.p,
    role =
      who === 'admin'
        ? 'admin'
        : who && who === o.pid
          ? 'partner'
          : ['courier', 'driver'].includes(P?.kind)
            ? 'courier'
            : null,
    own = o.cid === cid,
    need = o.mode === 'ride' ? 'driver' : 'courier';
  const step = s => {
    o.status = s;
    o.log = [...o.log, { s, t: Date.now() }];
  };
  for (const k of ['paid', 'courier', 'self', 'eta', 'status', 'review'].filter(k => k in patch)) {
    const v = patch[k];
    if (k === 'review' && own && o.status === 'done' && !o.review)
      o.review = { stars: Math.floor(num(v?.stars, 1, 5, 'rating')), text: str(v?.text, 500, 'review') };
    else if (k === 'status' && own && v === 'cancelled') {
      if (!(o.status === 'new' || (o.mode === 'ride' && o.status === 'accepted')))
        throw E(400, 'The order is already in progress. Call to cancel it.');
      step(v);
    } else if (
      k === 'status' &&
      v === 'rejected' &&
      !TK.closed(o) &&
      (role === 'partner' || role === 'admin')
    )
      step(v);
    else if (k === 'courier' && role === 'courier' && v === who && P.kind === need && !o.self) {
      if (o.courier && o.courier !== who)
        throw E(
          409,
          need === 'driver'
            ? 'Another driver has already taken this ride'
            : 'Another courier has already taken this order',
        );
      if (need === 'driver') {
        if (o.status !== 'new' || (P.co && P.co !== o.pid)) throw E(409, 'This ride is no longer available');
        o.courier = who;
        step('accepted');
      } else {
        if (o.mode !== 'delivery' || !['cooking', 'ready'].includes(o.status))
          throw E(409, 'This order is no longer available');
        o.courier = who;
      }
    } else if (
      k === 'courier' &&
      v === '' &&
      role &&
      ((role === 'courier' && o.courier === who) || role === 'admin') &&
      ['accepted', 'cooking', 'ready'].includes(o.status)
    ) {
      o.courier = '';
      if (o.mode === 'ride') step('new');
    } else if (k === 'self' && role === 'partner' && o.mode === 'delivery' && !o.courier) o.self = !!v;
    else if (k === 'eta' && (role === 'partner' || role === 'admin'))
      o.eta = Date.now() + num(v, 5, 240, 'time') * 6e4;
    else if (
      k === 'paid' &&
      v === true &&
      (role === 'admin' || role === 'partner' || (role === 'courier' && o.courier === who))
    )
      o.paid = true;
    else if (k === 'status' && role && !TK.closed(o)) {
      const m = TK.mover(o);
      if (
        !m ||
        m.next !== v ||
        !(role === 'admin' || (role === m.by && (role !== 'courier' || o.courier === who)))
      )
        throw E(403, 'This step is not available now');
      if (v === 'done' && !o.paid && o.total) throw E(400, 'First confirm that the payment was received');
      step(v);
    } else throw E(403, 'You are not allowed to do this');
  }
  return o;
}

export { makeOrder, patchOrder };
