import { E, enc, hex, rid } from './util.js';

// Field validation
const str = (v, n, name) => {
  if (v == null) return '';
  if (typeof v !== 'string') throw E(400, 'Неверное поле: ' + name);
  return v.trim().slice(0, n);
};
const num = (v, a, b, name) => {
  const x = Number(v);
  if (v === '' || v == null || !Number.isFinite(x) || x < a || x > b)
    throw E(400, 'Проверьте число: ' + name);
  return x;
};
const phone = v => {
  v = str(v, 24, 'телефон');
  if (v.replace(/\D/g, '').length < 9) throw E(400, 'Проверьте номер телефона');
  return v;
};
const photo = v => {
  v = str(v, 80, 'фото');
  if (v && !/^(\/photos\/[a-f0-9]+\.jpg|img\/[\w-]+\.webp)$/.test(v)) throw E(400, 'Неверное фото');
  return v;
};
const pt = (v, need) => {
  if (v == null) {
    if (need) throw E(400, 'Укажите точку на карте');
    return null;
  }
  return {
    lat: num(v.lat, -90, 90, 'карта'),
    lng: num(v.lng, -180, 180, 'карта'),
    text: str(v.text, 120, 'адрес'),
  };
};
const okId = s =>
  typeof s === 'string' && /^[\w-]{1,64}$/.test(s) && !['__proto__', 'constructor', 'prototype'].includes(s);
const okPin = p => {
  if (!/^\d{6}$/.test(p || '')) throw E(400, 'PIN состоит из 6 цифр');
  if (/^(\d)\1{5}$/.test(p) || '01234567890'.includes(p) || '9876543210'.includes(p))
    throw E(400, 'Такой PIN слишком легко угадать, придумайте другой');
  return p;
};
const pinHash = async (pin, salt) => {
  const k = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
  return hex(
    await crypto.subtle.deriveBits(
      { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 20000 },
      k,
      256,
    ),
  );
};
const mkPin = async pin => {
  const salt = rid(16);
  return { salt, hash: await pinHash(pin, salt) };
};

function cleanPartner(patch, admin) {
  const o = {},
    S = {
      name: 60,
      tag: 60,
      phone: 24,
      addr: 120,
      hours: 60,
      about: 300,
      eta: 40,
      pay: 120,
      car: 60,
      plate: 12,
      color: 20,
      move: 30,
    },
    N = { fee: 5000, freeFrom: 100000, min: 50000, base: 5000, km: 1000, wait: 240, tables: 8 },
    A = { blocked: 1, top: 1 };
  for (const [k, v] of Object.entries(patch)) {
    if (k === 'phone' && !admin) throw E(403, 'Номер телефона меняет администратор: по нему вы входите');
    if (S[k]) o[k] = str(v, S[k], k);
    else if (N[k]) o[k] = num(v, 0, N[k], k);
    else if (k === 'closed' || k === 'online' || (A[k] && admin)) o[k] = !!v;
    else if (k === 'photo') o[k] = photo(v);
    else if (k === 'loc') o[k] = pt(v);
    else if (k === 'rate' && admin) o[k] = v === '' || v == null ? '' : num(v, 0, 50, 'комиссия');
    else if (k === 'settled' && admin) o[k] = Date.now();
    else if (k === 'light' && Array.isArray(v))
      o[k] = v.slice(0, 20).map(x => [str(x[0], 80, 'блюдо'), num(x[1], 0, 1e5, 'цена')]);
    else if (k === 'items' && Array.isArray(v))
      o[k] = v.slice(0, 300).map(i => {
        if (!okId(i.id)) throw E(400, 'Неверная позиция');
        return {
          id: i.id,
          name: str(i.name, 80, 'название'),
          price: num(i.price, 0, 1e6, 'цена'),
          desc: str(i.desc, 300, 'описание'),
          art: str(i.art, 40, 'рисунок').replace(/[^\w:#]/g, ''),
          group: str(i.group, 40, 'группа'),
          cat: str(i.cat, 40, 'раздел'),
          hit: i.hit ? 1 : 0,
          unit: str(i.unit, 8, 'единица'),
          photo: photo(i.photo),
          hidden: !!i.hidden,
        };
      });
    else throw E(403, 'Это поле менять нельзя');
  }
  if ('name' in o && !o.name) throw E(400, 'Укажите название');
  return o;
}

export { okId, str, phone, pt, num, mkPin, okPin, pinHash, cleanPartner };
