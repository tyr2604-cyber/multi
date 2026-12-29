/* Rules shared by the browser and the server: prices, statuses and commissions use one set of formulas. */
// Partner kinds and the app each of them works in
const KINDS = {
  food: { one: 'Restaurant', many: 'Restaurants', route: 'restaurant', title: 'Restaurant workspace' },
  shop: { one: 'Shop', many: 'Shops', route: 'restaurant', title: 'Shop workspace' },
  courier: { one: 'Courier', many: 'Couriers', route: 'courier', title: 'Courier app' },
  driver: { one: 'Driver', many: 'Drivers', route: 'driver', title: 'Driver app' },
  taxi: {
    one: 'Taxi company',
    many: 'Taxi companies',
    route: 'taxi-company',
    title: 'Taxi company workspace',
  },
  auto: { one: 'Car service', many: 'Car services', route: 'service', title: 'Car service workspace' },
  fun: { one: 'Leisure', many: 'Entertainment', route: 'organizer', title: 'Organiser workspace' },
  care: { one: 'Services', many: 'Services', route: 'helper', title: 'Services workspace' },
  home: { one: 'Handyman', many: 'Handymen', route: 'master', title: 'Handyman workspace' },
};
const ROUTE_KINDS = {
  restaurant: ['food', 'shop'],
  courier: ['courier'],
  driver: ['driver'],
  taxi: ['taxi'],
  partner: ['auto', 'home', 'care', 'fun'],
};

// The path of an order depends on how it is fulfilled
const FLOW = {
  delivery: ['new', 'cooking', 'ready', 'onway', 'done'],
  pickup: ['new', 'cooking', 'ready', 'done'],
  table: ['new', 'accepted', 'done'],
  ride: ['new', 'accepted', 'arrived', 'riding', 'done'],
  visit: ['new', 'accepted', 'working', 'done'],
  call: ['new', 'accepted', 'onway', 'working', 'done'],
};
const STATUS = {
  new: 'Awaiting confirmation',
  accepted: 'Confirmed',
  cooking: 'Being prepared',
  ready: 'Ready',
  onway: 'On the way',
  arrived: 'The car has arrived',
  riding: 'On the road',
  working: 'In progress',
  done: 'Completed',
  rejected: 'Declined',
  cancelled: 'Cancelled',
};
// Label of the button that moves an order into this status
const NEXT = {
  accepted: 'Accept',
  cooking: 'Accept',
  ready: 'Ready',
  onway: 'On my way',
  arrived: 'I have arrived',
  riding: "Let's go",
  working: 'Start work',
  done: 'Finish',
};
const MODE = {
  delivery: 'Delivery',
  pickup: 'Pickup',
  table: 'Table',
  ride: 'Ride',
  visit: 'Booking',
  call: 'Home visit',
};
const PAY = { cash: 'Cash', transfer: 'Bank transfer' };

// Points of an imaginary town; example businesses are placed around the real centre with them
const PLACES = [
  ['Market Square', 200, 120],
  ['Old Park', 90, 60],
  ['Riverside', 330, 60],
  ['Hospital', 90, 180],
  ['Main Street', 200, 200],
  ['Garden Lane', 140, 120],
  ['Primary School', 260, 160],
  ['Castle Street', 260, 120],
  ['Bus station', 330, 200],
  ['Industrial Estate', 60, 240],
  ['Boat Rental', 370, 120],
  ['Ring road', 370, 260],
].map(([name, x, y]) => ({ name, x, y }));
const CLASSES = { eco: ['Economy', 1], comf: ['Comfort', 1.3], van: ['Minivan', 1.6] };
// Approximate road distance: straight line × 1.3
const hav = (a, b) => {
  const r = Math.PI / 180,
    h =
      Math.sin(((b.lat - a.lat) * r) / 2) ** 2 +
      Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
const dist = (a, b) => Math.max(1, Math.round(hav(a, b) * 13) / 10);
// Fares are rounded to ten cents
const ridePrice = (p, km, c) => Math.round((+p.base + p.km * km) * CLASSES[c][1] * 10) / 10;
// A partner's own location or, for examples, a point near the town centre
const locOf = (p, c) =>
  p.loc ||
  (p.demo && c
    ? {
        lat: c.lat + ((160 - PLACES[p.at || 0].y) * 15) / 111320,
        lng: c.lng + ((PLACES[p.at || 0].x - 200) * 15) / (111320 * Math.cos((c.lat * Math.PI) / 180)),
      }
    : null);

// Sums of decimal prices are rounded to whole cents, 0.1 + 0.2 stays 0.3
const cents = amount => Math.round(amount * 100) / 100;

// Delivery is free from the `freeFrom` total when the partner sets one
const fee = (p, sum) => (+p.freeFrom > 0 && sum >= +p.freeFrom ? 0 : +p.fee || 0);
// Totals are computed only here; the server never trusts a price from the phone
function total(partner, o) {
  if (o.mode === 'ride') return ridePrice(partner, dist(o.ride.from, o.ride.to), o.ride.cls);
  const list = partner.items || [];
  let sum = 0;
  for (const l of o.items || []) {
    const i = list.find(x => x.id === l.id && !x.hidden);
    if (!i) throw Error('This item is unavailable');
    sum += i.price * l.n;
  }
  return cents(sum + (o.mode === 'delivery' ? fee(partner, sum) : 0));
}
// Who moves the order forward
function mover(o) {
  const f = FLOW[o.mode],
    next = f[f.indexOf(o.status) + 1];
  if (!next) return null;
  return {
    next,
    by:
      o.mode === 'ride' || (o.mode === 'delivery' && !o.self && (next === 'onway' || next === 'done'))
        ? 'courier'
        : 'partner',
  };
}
// What the commission is charged on and who owes it: the driver for a ride, the partner otherwise. Delivery is exempt
const base = o =>
  o.mode === 'delivery' ? cents((o.items || []).reduce((s, i) => s + i.price * i.n, 0)) : o.total;
const payer = o => (o.mode === 'ride' ? o.courier : o.pid);
// Notifications are written on the server, where the reader's language is unknown
const euro = amount => `€${amount.toFixed(2)}`;
const tel9 = s =>
  String(s || '')
    .replace(/\D/g, '')
    .slice(-9);
// '10:00–22:00' → is the business open at this minute of the day? Text without hours never blocks an order
const openAt = (hours, minute) => {
  const m = String(hours || '').match(/(\d{1,2}):(\d\d)\s*[-–—]\s*(\d{1,2}):(\d\d)/);
  if (!m) return true;
  const from = m[1] * 60 + +m[2];
  const to = m[3] * 60 + +m[4];
  if (from === to) return true;
  return from < to ? minute >= from && minute < to : minute >= from || minute < to;
};
const CITY_CLOCK = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin',
  hour: '2-digit',
  minute: '2-digit',
});
const cityMinute = (now = new Date()) => {
  const [h, m] = CITY_CLOCK.format(now).split(':');
  return (h % 24) * 60 + +m;
};
const closed = o => ['done', 'rejected', 'cancelled'].includes(o.status);

export {
  CLASSES,
  FLOW,
  KINDS,
  MODE,
  NEXT,
  PAY,
  ROUTE_KINDS,
  STATUS,
  base,
  cents,
  cityMinute,
  closed,
  dist,
  euro,
  fee,
  hav,
  locOf,
  mover,
  openAt,
  payer,
  ridePrice,
  tel9,
  total,
};
