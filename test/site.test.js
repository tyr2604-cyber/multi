import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { de, en } from '../site/content.js';
import { page } from '../site/page.js';

const shape = value =>
  value && typeof value === 'object'
    ? Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]))
    : typeof value;

describe('the website', () => {
  it('says the same things in both languages', () => {
    assert.deepEqual(shape(de), shape(en));
  });
  it('tells one story: a caption, a mark and a phone for every step', () => {
    const html = page(en, { css: '', js: '', root: '' });
    const shown = new Set(
      [...html.matchAll(/class="scr[^"]*" data-on="([^"]+)"/g)].flatMap(m => m[1].split(' ')),
    );
    assert.deepEqual([...shown].map(Number).sort(), en.story.steps.keys().toArray());
  });
  it('leaves no unfinished placeholders except the counted figures', () => {
    const html = page(de, { css: '', js: '', root: '../' });
    assert.deepEqual([...new Set(html.match(/%[A-Z]+%/g))].sort(), ['%KB%', '%TESTS%']);
    assert.doesNotMatch(html, /undefined|\[object/);
  });
});
