import { DAY, E } from './util.js';

// Documents with indexed columns. a: owner (partner or phone), b: customer, c: courier or driver, s: status
const SCHEMA = [
  'CREATE TABLE IF NOT EXISTS docs(col TEXT, id TEXT, rev INTEGER DEFAULT 1, ts INTEGER, a TEXT, b TEXT, c TEXT, s TEXT, j TEXT, PRIMARY KEY(col,id))',
  'CREATE INDEX IF NOT EXISTS ia ON docs(col,a,ts)',
  'CREATE INDEX IF NOT EXISTS ib ON docs(col,b,ts)',
  'CREATE INDEX IF NOT EXISTS ic ON docs(col,c,ts)',
  'CREATE INDEX IF NOT EXISTS i_s ON docs(col,s,ts)',
  'CREATE TABLE IF NOT EXISTS hits(k TEXT, t INTEGER)',
  'CREATE INDEX IF NOT EXISTS ih ON hits(k,t)',
  'CREATE TABLE IF NOT EXISTS photos(id TEXT PRIMARY KEY, b BLOB)',
  'CREATE TABLE IF NOT EXISTS slots(k TEXT PRIMARY KEY, oid TEXT)',
  'CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY, v TEXT)',
  "INSERT OR IGNORE INTO meta VALUES('ver','1')",
];
const DBX = db => ({
  q: (sql, ...a) => db.prepare(sql).bind(...a),
  async all(sql, ...a) {
    return (await this.q(sql, ...a).all()).results;
  },
  async docs(where, ...a) {
    return Object.fromEntries(
      (await this.all('SELECT id,rev,j FROM docs WHERE ' + where, ...a)).map(r => [
        r.id,
        { ...JSON.parse(r.j), _rev: r.rev },
      ]),
    );
  },
  async get(col, id) {
    const r = await this.q('SELECT rev,j FROM docs WHERE col=? AND id=?', col, id).first();
    return r && { ...JSON.parse(r.j), _rev: r.rev };
  },
  put(col, id, d, x = {}) {
    const { _rev, ...j } = d;
    return this.q(
      'INSERT INTO docs(col,id,ts,a,b,c,s,j) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(col,id) DO UPDATE SET rev=rev+1,ts=excluded.ts,a=excluded.a,b=excluded.b,c=excluded.c,s=excluded.s,j=excluded.j',
      col,
      id,
      x.ts || Date.now(),
      x.a ?? null,
      x.b ?? null,
      x.c ?? null,
      x.s ?? null,
      JSON.stringify(j),
    );
  },
  // Writes only if nobody has changed the document since it was read
  async cas(id, o) {
    const { _rev, ...j } = o;
    const r = await this.q(
      "UPDATE docs SET rev=rev+1,c=?,s=?,j=? WHERE col='orders' AND id=? AND rev=?",
      o.courier || null,
      o.status,
      JSON.stringify(j),
      id,
      _rev,
    ).run();
    if (!r.meta.changes) throw E(409, 'Someone has just changed this order. Take another look.');
  },
  bump: () => db.prepare("UPDATE meta SET v=v+1 WHERE k='ver'").run(),
  async meta(k) {
    return (await this.q('SELECT v FROM meta WHERE k=?', k).first())?.v;
  },
  run: l => db.batch(l),
});
const createSchema = db => db.batch(SCHEMA.map(sql => db.prepare(sql)));
// The schema is created once per worker instance, before the first query
let schemaReady;
const prepareSchema = db => {
  if (!schemaReady) {
    schemaReady = createSchema(db);
    schemaReady.catch(() => {
      schemaReady = null;
    });
  }
  return schemaReady;
};
async function limit(D, key, max, ms, msg) {
  const now = Date.now(),
    r = await D.run([
      D.q('INSERT INTO hits VALUES(?,?)', key, now),
      D.q('SELECT COUNT(*) n FROM hits WHERE k=? AND t>?', key, now - ms),
    ]);
  if (Math.random() < 0.02) await D.q('DELETE FROM hits WHERE t<?', now - DAY).run();
  if (r[1].results[0].n > max) throw E(429, msg || 'Too many attempts. Wait 15 minutes.');
}

export { DBX, createSchema, limit, prepareSchema };
