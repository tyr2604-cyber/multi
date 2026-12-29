import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import * as TK from '../src/shared/rules.js';

const menu = [
  { id: 'soup', price: 7.4 },
  { id: 'tea', price: 2.1, hidden: true },
];
const cafe = { fee: 2.9, freeFrom: 20, items: menu };

describe('totals', () => {
  it('adds the delivery fee to small orders only', () => {
    assert.equal(TK.total(cafe, { mode: 'delivery', items: [{ id: 'soup', n: 1 }] }), 10.3);
    assert.equal(TK.total(cafe, { mode: 'delivery', items: [{ id: 'soup', n: 3 }] }), 22.2);
  });
  it('never charges delivery for pickup', () => {
    assert.equal(TK.total(cafe, { mode: 'pickup', items: [{ id: 'soup', n: 1 }] }), 7.4);
  });
  it('keeps whole cents when decimals add up badly', () => {
    const items = [{ id: 'soup', n: 1 }];
    const cheap = { fee: 0.2, items: [{ id: 'soup', price: 0.1 }] };
    assert.equal(TK.total(cheap, { mode: 'delivery', items }), 0.3);
  });
  it('refuses an item taken off the menu', () => {
    assert.throws(() => TK.total(cafe, { mode: 'pickup', items: [{ id: 'tea', n: 1 }] }));
  });
});

describe('taxi fares', () => {
  it('multiply by the class and round to ten cents', () => {
    const company = { base: 4.5, km: 2.4 };
    assert.equal(TK.ridePrice(company, 3.2, 'eco'), 12.2);
    assert.equal(TK.ridePrice(company, 3.2, 'comf'), 15.8);
  });
});

describe('commission', () => {
  it('is charged on food, not on delivery', () => {
    const order = { mode: 'delivery', total: 10.3, items: [{ price: 7.4, n: 1 }] };
    assert.equal(TK.base(order), 7.4);
  });
  it('is owed by the driver for a ride and by the business otherwise', () => {
    assert.equal(TK.payer({ mode: 'ride', courier: 'driver', pid: 'company' }), 'driver');
    assert.equal(TK.payer({ mode: 'pickup', pid: 'cafe' }), 'cafe');
  });
});

describe('who moves an order forward', () => {
  it('hands a ready delivery to the courier', () => {
    assert.deepEqual(TK.mover({ mode: 'delivery', status: 'ready' }), { next: 'onway', by: 'courier' });
  });
  it('keeps it with the restaurant that delivers itself', () => {
    assert.equal(TK.mover({ mode: 'delivery', status: 'ready', self: true }).by, 'partner');
  });
  it('stops at the last step', () => {
    assert.equal(TK.mover({ mode: 'ride', status: 'done' }), null);
  });
});

describe('opening hours', () => {
  const at = (h, m = 0) => h * 60 + m;
  it('opens on the minute and closes on the minute', () => {
    assert.equal(TK.openAt('10:00–22:00', at(9, 59)), false);
    assert.equal(TK.openAt('10:00–22:00', at(10)), true);
    assert.equal(TK.openAt('10:00–22:00', at(22)), false);
  });
  it('works past midnight', () => {
    assert.equal(TK.openAt('18:00 - 02:00', at(1)), true);
    assert.equal(TK.openAt('18:00 - 02:00', at(3)), false);
  });
  it('does not block orders when the hours are free text', () => {
    assert.equal(TK.openAt('Around the clock', at(3)), true);
    assert.equal(TK.openAt('', at(3)), true);
  });
  it('uses the local time of the city, daylight saving included', () => {
    assert.equal(TK.cityMinute(new Date('2026-01-15T10:00:00Z')), at(11));
    assert.equal(TK.cityMinute(new Date('2026-07-15T10:00:00Z')), at(12));
  });
});
