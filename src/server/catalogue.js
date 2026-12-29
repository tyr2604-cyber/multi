import { PARTNERS } from '../shared/partners.js';

// Catalogue: the built-in list with the changes from the database on top
const over = (base, m) => {
  const o = {};
  base.forEach(x => (o[x.id] = x));
  for (const k of Object.keys(m)) {
    const { _rev, ...x } = m[k];
    o[k] = { ...o[k], ...x, id: k };
  }
  return o;
};
const getConf = async D => ({
  title: 'What do you need today?',
  city: '',
  center: null,
  fee: 10,
  demo: true,
  ...(await D.get('conf', 'main')),
});
const partners = async D => over(PARTNERS, await D.docs("col='partners'"));
const one = async (D, id) => {
  const b = PARTNERS.find(p => p.id === id),
    d = await D.get('partners', id);
  if (!b && !d) return null;
  const { _rev, ...x } = d || {};
  return { ...b, ...x, id };
};

export { getConf, one, partners };
