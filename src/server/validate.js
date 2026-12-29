import { E, enc, hex, rid, sameText } from './util.js';

// Field validation
const str = (v, n, name) => {
  if (v == null) return '';
  if (typeof v !== 'string') throw E(400, 'Invalid field: ' + name);
  return v.trim().slice(0, n);
};
const num = (v, a, b, name) => {
  const x = Number(v);
  if (v === '' || v == null || !Number.isFinite(x) || x < a || x > b)
    throw E(400, 'Check the number: ' + name);
  return x;
};
const phone = v => {
  v = str(v, 24, 'phone');
  if (v.replace(/\D/g, '').length < 9) throw E(400, 'Check the phone number');
  return v;
};
const photo = v => {
  v = str(v, 80, 'photo');
  if (v && !/^(\/photos\/[a-f0-9]+\.jpg|img\/[\w-]+\.webp)$/.test(v)) throw E(400, 'Invalid photo');
  return v;
};
const pt = (v, need) => {
  if (v == null) {
    if (need) throw E(400, 'Choose a point on the map');
    return null;
  }
  return {
    lat: num(v.lat, -90, 90, 'map'),
    lng: num(v.lng, -180, 180, 'map'),
    text: str(v.text, 120, 'address'),
  };
};
const okId = s =>
  typeof s === 'string' && /^[\w-]{1,64}$/.test(s) && !['__proto__', 'constructor', 'prototype'].includes(s);
const okPin = p => {
  if (!/^\d{6}$/.test(p || '')) throw E(400, 'The PIN has 6 digits');
  if (/^(\d)\1{5}$/.test(p) || '01234567890'.includes(p) || '9876543210'.includes(p))
    throw E(400, 'This PIN is too easy to guess, choose another');
  return p;
};
// Cloudflare allows at most 100,000 rounds; hashes saved with fewer keep their own number
const PIN_ROUNDS = 100000;
const pinHash = async (pin, salt, rounds = 20000) => {
  const k = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
  return hex(
    await crypto.subtle.deriveBits(
      { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: rounds },
      k,
      256,
    ),
  );
};
const mkPin = async pin => {
  const salt = rid(16);
  return { salt, rounds: PIN_ROUNDS, hash: await pinHash(pin, salt, PIN_ROUNDS) };
};
const pinMatches = async (pin, secret) => {
  // Unknown numbers take as long as known ones, so timing does not reveal who works here
  const { salt = 'none', rounds = PIN_ROUNDS, hash = '' } = secret || {};
  return sameText(await pinHash(pin, salt, rounds), hash);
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
    if (k === 'phone' && !admin)
      throw E(403, 'The administrator changes the phone number: you sign in with it');
    if (S[k]) o[k] = str(v, S[k], k);
    else if (N[k]) o[k] = num(v, 0, N[k], k);
    else if (k === 'closed' || k === 'online' || (A[k] && admin)) o[k] = !!v;
    else if (k === 'photo') o[k] = photo(v);
    else if (k === 'loc') o[k] = pt(v);
    else if (k === 'rate' && admin) o[k] = v === '' || v == null ? '' : num(v, 0, 50, 'commission');
    else if (k === 'settled' && admin) o[k] = Date.now();
    else if (k === 'light' && Array.isArray(v))
      o[k] = v.slice(0, 20).map(x => [str(x[0], 80, 'dish'), num(x[1], 0, 1e5, 'price')]);
    else if (k === 'items' && Array.isArray(v))
      o[k] = v.slice(0, 300).map(i => {
        if (!okId(i.id)) throw E(400, 'Invalid item');
        return {
          id: i.id,
          name: str(i.name, 80, 'name'),
          price: num(i.price, 0, 1e6, 'price'),
          desc: str(i.desc, 300, 'description'),
          art: str(i.art, 40, 'picture').replace(/[^\w:#]/g, ''),
          group: str(i.group, 40, 'group'),
          cat: str(i.cat, 40, 'section'),
          hit: i.hit ? 1 : 0,
          unit: str(i.unit, 8, 'unit'),
          photo: photo(i.photo),
          hidden: !!i.hidden,
        };
      });
    else throw E(403, 'This field cannot be changed');
  }
  if ('name' in o && !o.name) throw E(400, 'Enter a name');
  return o;
}

export { okId, str, phone, pt, num, mkPin, okPin, pinMatches, cleanPartner };
