/* Nobody works before the administrator approves them. */
import * as TK from '../../shared/rules.js';
import { limit } from '../db.js';
import { one } from '../catalogue.js';
import { E, rid } from '../util.js';
import { mkPin, okId, okPin, phone, str } from '../validate.js';

const HOUR = 36e5;

// Folder of the installable app where each kind of partner works
const APP_OF = {
  food: 'restaurant',
  shop: 'restaurant',
  courier: 'courier',
  driver: 'driver',
  taxi: 'taxi',
  auto: 'partner',
  fun: 'partner',
  care: 'partner',
  home: 'partner',
};

const DEFAULT_SCENE = {
  food: 'burger',
  shop: 'shop',
  taxi: 'taxi',
  driver: 'taxi',
  auto: 'lift',
  fun: 'kids',
  care: 'parcel',
  home: 'drill',
  courier: 'parcel',
};

async function apply(c, body) {
  const { D, cid } = c;
  if (!cid) throw E(400, 'Обновите страницу');
  await limit(D, 'app' + c.ip, 8, HOUR);
  if (!Object.hasOwn(TK.KINDS, body.kind)) throw E(400, 'Выберите направление');
  const digits = TK.tel9(phone(body.phone));
  const application = {
    kind: body.kind,
    name: str(body.name, 60, 'имя'),
    phone: phone(body.phone),
    about: str(body.about, 300, 'о себе'),
    addr: str(body.addr, 120, 'адрес'),
    car: str(body.car, 60, 'машина'),
    color: str(body.color, 20, 'цвет'),
    plate: str(body.plate, 12, 'номер').toUpperCase(),
    move: str(body.move, 30, 'транспорт'),
    co: okId(body.co) && (await one(D, body.co))?.kind === 'taxi' ? body.co : '',
    status: 'pending',
    ts: Date.now(),
    pin: await mkPin(okPin(body.pin)),
  };
  const { kind } = application;
  if (!application.name) throw E(400, 'Укажите имя или название');
  if (kind === 'driver' && !(application.car && application.plate)) throw E(400, 'Укажите машину и её номер');
  for (const id of Object.keys(await D.docs("col='pins' AND a=?", digits)))
    if ((await one(D, id))?.kind === kind) throw E(409, 'Этот номер уже подключён. Войдите по PIN.');
  const pending = Object.values(await D.docs("col='apps' AND a=? AND s='pending'", digits));
  if (pending.some(x => x.kind === kind)) throw E(409, 'Заявка с этим номером уже на проверке');

  const keys = { ts: application.ts, a: digits, b: cid, s: 'pending' };
  await D.put('apps', 'a' + rid(6), application, keys).run();
  c.notify('a', ['admin'], `Новая заявка: ${TK.KINDS[kind].one}, ${application.name}`, '/admin/');
}

// What a newly approved partner starts with. A business opens itself once its profile is ready
function newPartner(a) {
  const mobile = ['courier', 'driver'].includes(a.kind);
  return {
    kind: a.kind,
    name: a.name,
    phone: a.phone,
    about: a.about,
    tag: TK.KINDS[a.kind].one,
    scene: DEFAULT_SCENE[a.kind],
    since: Date.now(),
    ...(mobile
      ? { online: false, car: a.car, color: a.color, plate: a.plate, move: a.move, co: a.co }
      : {
          addr: a.addr,
          hours: '',
          items: [],
          closed: a.kind !== 'taxi',
          mode: a.kind === 'home' ? 'call' : 'visit',
        }),
    ...(['food', 'shop'].includes(a.kind) && {
      fee: 50,
      min: 0,
      eta: '40–60 мин',
      tables: a.kind === 'food' ? 8 : 0,
    }),
    ...(a.kind === 'taxi' && { base: 60, km: 14, wait: 6, color: '#ffcf1a' }),
  };
}

async function decide(c, body) {
  c.requireAdmin();
  const { D } = c;
  const application = okId(body.id) && (await D.get('apps', body.id));
  if (!application || application.status !== 'pending') throw E(400, 'Заявка уже обработана');
  const { a: digits, b: applicant } = await D.q(
    "SELECT a,b FROM docs WHERE col='apps' AND id=?",
    body.id,
  ).first();
  const { pin, ...rest } = application;
  const keys = { ts: application.ts, a: digits, b: applicant };

  if (body.ok) {
    const id = 'p' + rid(6);
    await D.run([
      D.put('partners', id, newPartner(application)),
      D.put('pins', id, pin, { a: digits }),
      D.put('apps', body.id, { ...rest, status: 'approved', pid: id }, { ...keys, s: 'approved' }),
    ]);
  } else {
    const why = str(body.why, 200, 'причина');
    await D.put('apps', body.id, { ...rest, status: 'rejected', why }, { ...keys, s: 'rejected' }).run();
  }
  const text = body.ok ? 'Вас приняли! Войдите и начинайте работу.' : 'По вашей заявке есть ответ';
  c.notify('b', [applicant], text, `/${APP_OF[application.kind]}/`);
}

export { APP_OF, apply, decide };
