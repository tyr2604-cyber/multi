import assert from 'node:assert/strict';
import { it } from 'node:test';
import { en } from '../src/client/i18n/en.js';
import * as TK from '../src/shared/rules.js';

it('has English for every status, method and payment', () => {
  const labels = [TK.STATUS, TK.NEXT, TK.MODE, TK.PAY].flatMap(Object.values);
  assert.deepEqual(
    labels.filter(text => !Object.hasOwn(en, text)),
    [],
  );
});

it('leaves no Cyrillic in English', () => {
  const mixed = Object.entries(en).filter(([, text]) => /[а-яіїєґ]/i.test(text));
  assert.deepEqual(mixed, []);
});
