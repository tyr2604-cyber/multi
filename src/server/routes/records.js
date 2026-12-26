/* Edits of existing records and photo uploads. */
import * as TK from '../../shared/rules.js';
import { limit } from '../db.js';
import { one } from '../catalogue.js';
import { E, rid } from '../util.js';
import { cleanPartner, num, okId, pt, str } from '../validate.js';
import * as orders from './orders.js';

const MAX_PHOTO = 7e5;

async function changePartner(c, id, patch) {
  const { D, me } = c;
  const allowed = me && (me.id === 'admin' || me.id === id);
  if (!allowed || !(await one(D, id))) throw E(403, 'Нет права');
  const changes = cleanPartner(patch, me.id === 'admin');
  const { _rev, ...saved } = (await D.get('partners', id)) || {};
  const batch = [D.put('partners', id, { ...saved, ...changes })];
  if (changes.blocked) batch.push(D.q("DELETE FROM docs WHERE col='ses' AND a=?", id));
  if (changes.phone)
    batch.push(D.q("UPDATE docs SET a=? WHERE col='pins' AND id=?", TK.tel9(changes.phone), id));
  await D.run(batch);
}

async function changeConfig(c, _id, patch) {
  c.requireAdmin();
  const { _rev, ...conf } = await c.conf();
  if ('title' in patch) conf.title = str(patch.title, 60, 'заголовок');
  if ('fee' in patch) conf.fee = num(patch.fee, 0, 50, 'комиссия');
  if ('demo' in patch) conf.demo = !!patch.demo;
  if ('city' in patch) {
    conf.city = str(patch.city, 60, 'город');
    conf.center = pt(patch.center, 1);
  }
  await c.D.put('conf', 'main', conf).run();
}

const WRITERS = { orders: orders.change, partners: changePartner, conf: changeConfig };

async function write(c, { col, id, patch }) {
  if (!okId(id) || !patch || typeof patch !== 'object') throw E(400, 'Неверный запрос');
  if (!Object.hasOwn(WRITERS, col)) throw E(403, 'Нет права');
  await WRITERS[col](c, id, patch);
}

async function uploadPhoto(c) {
  if (!c.me) throw E(403, 'Нужен вход');
  await limit(c.D, 'ph' + c.me.id, 80, 36e5);
  const buffer = await c.req.arrayBuffer();
  const [a, b, d] = new Uint8Array(buffer);
  if (buffer.byteLength > MAX_PHOTO) throw E(413, 'Фото слишком большое');
  if (a !== 0xff || b !== 0xd8 || d !== 0xff) throw E(400, 'Нужен файл JPEG');
  const id = rid(12);
  await c.D.q('INSERT INTO photos VALUES(?,?)', id, buffer).run();
  return { url: `/photos/${id}.jpg` };
}

export { uploadPhoto, write };
