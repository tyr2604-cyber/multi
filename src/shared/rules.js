/* Rules shared by the browser and the server: prices, statuses and commissions use one set of formulas. */
// Partner kinds and the app each of them works in
const KINDS = {
  food: { one: 'Ресторан', many: 'Рестораны', route: 'restaurant', title: 'Кабинет ресторана' },
  shop: { one: 'Магазин', many: 'Магазины', route: 'restaurant', title: 'Кабинет магазина' },
  courier: { one: 'Курьер', many: 'Курьеры', route: 'courier', title: 'Приложение курьера' },
  driver: { one: 'Водитель', many: 'Водители', route: 'driver', title: 'Приложение водителя' },
  taxi: { one: 'Служба такси', many: 'Службы такси', route: 'taxi-company', title: 'Кабинет службы такси' },
  auto: { one: 'Автосервис', many: 'Автосервисы', route: 'service', title: 'Кабинет автосервиса' },
  fun: { one: 'Отдых', many: 'Развлечения', route: 'organizer', title: 'Кабинет организатора' },
  care: { one: 'Услуги', many: 'Услуги', route: 'helper', title: 'Кабинет услуг' },
  home: { one: 'Мастер', many: 'Мастера', route: 'master', title: 'Кабинет мастера' },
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
  new: 'Ждёт подтверждения',
  accepted: 'Подтверждён',
  cooking: 'Готовится',
  ready: 'Готов',
  onway: 'В пути',
  arrived: 'Машина подъехала',
  riding: 'Едем',
  working: 'Выполняется',
  done: 'Завершён',
  rejected: 'Отклонён',
  cancelled: 'Отменён',
};
// Label of the button that moves an order into this status
const NEXT = {
  accepted: 'Принять',
  cooking: 'Принять',
  ready: 'Готово',
  onway: 'Выезжаю',
  arrived: 'Я на месте',
  riding: 'Поехали',
  working: 'Начать работу',
  done: 'Завершить',
};
const MODE = {
  delivery: 'Доставка',
  pickup: 'Самовывоз',
  table: 'Стол',
  ride: 'Поездка',
  visit: 'Запись',
  call: 'Выезд',
};
const PAY = { cash: 'Наличными', transfer: 'Переводом на карту' };

// Points of an imaginary town; example businesses are placed around the real centre with them
const PLACES = [
  ['Рыночная площадь', 200, 120],
  ['Старый парк', 90, 60],
  ['Набережная', 330, 60],
  ['Больница', 90, 180],
  ['Улица Мира', 200, 200],
  ['Садовая', 140, 120],
  ['Школа №2', 260, 160],
  ['Центральный проспект', 260, 120],
  ['Автовокзал', 330, 200],
  ['Завод', 60, 240],
  ['Лодочная станция', 370, 120],
  ['Объездная', 370, 260],
].map(([name, x, y]) => ({ name, x, y }));
const CLASSES = { eco: ['Эконом', 1], comf: ['Комфорт', 1.3], van: ['Минивэн', 1.6] };
// Approximate road distance: straight line × 1.3
const hav = (a, b) => {
  const r = Math.PI / 180,
    h =
      Math.sin(((b.lat - a.lat) * r) / 2) ** 2 +
      Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
const dist = (a, b) => Math.max(1, Math.round(hav(a, b) * 13) / 10);
const ridePrice = (p, km, c) => Math.round(((+p.base + p.km * km) * CLASSES[c][1]) / 5) * 5;
// A partner's own location or, for examples, a point near the town centre
const locOf = (p, c) =>
  p.loc ||
  (p.demo && c
    ? {
        lat: c.lat + ((160 - PLACES[p.at || 0].y) * 15) / 111320,
        lng: c.lng + ((PLACES[p.at || 0].x - 200) * 15) / (111320 * Math.cos((c.lat * Math.PI) / 180)),
      }
    : null);

// Delivery is free from the `freeFrom` total when the partner sets one
const fee = (p, sum) => (+p.freeFrom > 0 && sum >= +p.freeFrom ? 0 : +p.fee || 0);
// Totals are computed only here; the server never trusts a price from the phone
function total(partner, o) {
  if (o.mode === 'ride') return ridePrice(partner, dist(o.ride.from, o.ride.to), o.ride.cls);
  const list = partner.items || [];
  let sum = 0;
  for (const l of o.items || []) {
    const i = list.find(x => x.id === l.id && !x.hidden);
    if (!i) throw Error('Позиция недоступна');
    sum += i.price * l.n;
  }
  return sum + (o.mode === 'delivery' ? fee(partner, sum) : 0);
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
  o.total - (o.mode === 'delivery' ? o.total - (o.items || []).reduce((s, i) => s + i.price * i.n, 0) : 0);
const payer = o => (o.mode === 'ride' ? o.courier : o.pid);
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
  timeZone: 'Europe/Kyiv',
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
  cityMinute,
  closed,
  dist,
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
