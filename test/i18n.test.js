import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { catalogueDe } from '../src/client/i18n/de-catalogue.js';
import { interfaceDe } from '../src/client/i18n/de.js';
import { PARTNERS } from '../src/shared/partners.js';
import * as TK from '../src/shared/rules.js';

const missing = (texts, dictionary) => [...new Set(texts)].filter(t => t && !Object.hasOwn(dictionary, t));

describe('German', () => {
  it('covers every status, step, method and payment', () => {
    const labels = [TK.STATUS, TK.NEXT, TK.MODE, TK.PAY].flatMap(Object.values);
    assert.deepEqual(missing(labels, interfaceDe), []);
  });
  it('covers partner kinds and taxi classes', () => {
    const kinds = Object.values(TK.KINDS).flatMap(({ one, many, title }) => [one, many, title]);
    const classes = Object.values(TK.CLASSES).map(([name]) => name);
    assert.deepEqual(missing([...kinds, ...classes], interfaceDe), []);
  });
  it('covers descriptions in the example catalogue', () => {
    const same = new Set(['Pizza', 'Yoga', 'Sauna', 'Bowling', 'Glamping', 'Escape room', '300 ml', '60 cm']);
    const texts = PARTNERS.flatMap(p => [p.tag, p.about, ...(p.items || []).map(i => i.desc)]);
    assert.deepEqual(
      missing(texts, catalogueDe).filter(t => !same.has(t)),
      [],
    );
  });
  it('contains no empty translations', () => {
    const empty = Object.entries({ ...interfaceDe, ...catalogueDe }).filter(([, text]) => !text.trim());
    assert.deepEqual(empty, []);
  });
});
