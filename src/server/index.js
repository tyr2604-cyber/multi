/* Entry point of the Cloudflare Pages worker. */
import { E } from './util.js';
import { api } from './api.js';

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url),
      J = (c, o) =>
        new Response(JSON.stringify(o), {
          status: c,
          headers: {
            'content-type': 'application/json',
            'cache-control': 'no-store',
            'x-content-type-options': 'nosniff',
          },
        });
    if (url.pathname.startsWith('/api/'))
      try {
        if (!env.DB) throw E(503, 'База ещё не подключена');
        return J(200, await api(url.pathname.slice(5), req, env, ctx));
      } catch (e) {
        if (typeof e.code !== 'number') console.error(e.stack || e);
        return J(typeof e.code === 'number' ? e.code : 500, {
          error: typeof e.code === 'number' ? e.message : 'Ошибка сервера, попробуйте ещё раз',
        });
      }
    const m = url.pathname.match(/^\/photos\/([a-f0-9]{24})\.jpg$/);
    if (m) {
      const r = await env.DB.prepare('SELECT b FROM photos WHERE id=?').bind(m[1]).first();
      return r
        ? new Response(new Uint8Array(r.b), {
            headers: {
              'content-type': 'image/jpeg',
              'cache-control': 'public, max-age=31536000, immutable',
              'x-content-type-options': 'nosniff',
            },
          })
        : new Response('Нет фото', { status: 404 });
    }
    return env.ASSETS.fetch(req);
  },
};
