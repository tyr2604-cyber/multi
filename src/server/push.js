import { b64u, enc } from './util.js';

// Web Push without a payload: the phone asks this server for the text itself
const PUSH_HOSTS =
  /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[\w-]+\.notify\.windows\.com|web\.push\.apple\.com|[\w-]+\.push\.apple\.com)$/;
async function vapid(D) {
  let v = await D.meta('vapid');
  if (!v) {
    const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, [
      'sign',
      'verify',
    ]);
    v = JSON.stringify({
      pub: b64u(await crypto.subtle.exportKey('raw', k.publicKey)),
      jwk: await crypto.subtle.exportKey('jwk', k.privateKey),
    });
    await D.q("INSERT OR IGNORE INTO meta VALUES('vapid',?)", v).run();
    v = await D.meta('vapid');
  }
  return JSON.parse(v);
}
async function push(D, origin, list, text, url) {
  if (!list.length) return;
  const v = await vapid(D),
    key = await crypto.subtle.importKey('jwk', v.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, [
      'sign',
    ]),
    jwt = {};
  await D.run(
    list.map(([id, s]) =>
      D.q("UPDATE docs SET j=? WHERE col='subs' AND id=?", JSON.stringify({ ep: s.ep, text, url }), id),
    ),
  );
  await Promise.all(
    list.map(async ([id, s]) => {
      try {
        const aud = new URL(s.ep).origin;
        if (!jwt[aud]) {
          const h =
            b64u(enc.encode('{"typ":"JWT","alg":"ES256"}')) +
            '.' +
            b64u(
              enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 43200, sub: origin })),
            );
          jwt[aud] =
            h + '.' + b64u(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(h)));
        }
        const r = await fetch(s.ep, {
          method: 'POST',
          headers: { TTL: '600', Urgency: 'high', Authorization: `vapid t=${jwt[aud]}, k=${v.pub}` },
        });
        if (r.status === 404 || r.status === 410)
          await D.q("DELETE FROM docs WHERE col='subs' AND id=?", id).run();
      } catch {}
    }),
  );
}
const subsOf = async (D, field, ids) =>
  ids.length
    ? Object.entries(
        await D.docs(`col='subs' AND ${field} IN (${ids.map(() => '?').join()}) LIMIT 20`, ...ids),
      )
    : [];

export { vapid, push, subsOf, PUSH_HOSTS };
