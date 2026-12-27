import { markup } from '../core/markup.js';
import { Store } from '../core/store.js';
import { APP, KS, R, install, me, pinf, shell } from './shell.js';
import { F, S, acts, area, empty, esc, ico, inp, need, sel, toast } from '../core/ui.js';
import * as PH from '../core/photos.js';
import * as SC from '../core/sound.js';
import { trs } from '../core/i18n.js';
import { startGeo, stopGeo } from './geo.js';
import { mineNow } from './rider.js';

// Sign-in, application, waiting for a decision
const PITCH = {
  courier: ['Доставляйте, когда удобно', 'Видите ресторан, маршрут и оплату до того, как взять заказ.'],
  driver: [
    'Вызовы без диспетчера',
    'Цена и маршрут известны заранее. Вышли на линию, и заказы приходят сами.',
  ],
  restaurant: ['Заказы прямо на кухню', 'Меню, стоп-лист, столы и деньги в одном месте.'],
  taxi: ['Ваша служба в приложении', 'Свой тариф, свои водители, все поездки на виду.'],
  partner: ['Клиенты находят вас сами', 'Заявки с адресом, временем и ценой.'],
};
const last = () => Store.apps().filter(a => KS.includes(a.kind))[0];
const gate = () => {
  if (!Store.D.ver)
    return shell(APP[0], [], empty(APP[2], 'Подключаемся…', 'Если экран не меняется, проверьте интернет.'));
  const a = last();
  if (F.scr === 'join') return joinForm();
  if (a?.status === 'pending' && F.scr !== 'login')
    return shell(
      APP[0],
      [],
      markup`
        <div class="login">
          <div class="pic">${PH.scene(APP[2])}</div>
          <h1>Заявка на проверке</h1>
          <p>Администратор проверит данные и откроет доступ. Экран обновится сам.</p>
          <div class="box">
            <div class="line">
              <span>Кто</span>
              <b>${esc(a.name)}</b>
            </div>
            <div class="line">
              <span>Телефон</span>
              <b>${esc(a.phone)}</b>
            </div>
          </div>
          ${Store.pushIs() ? '<p class="ok">Сообщим, когда придёт ответ.</p>' : `<button class="btn" data-a="push">${ico('bell')}<span>Сообщить, когда примут</span></button>`}
          <button class="btn lite" data-a="scr" data-v="login">Уже есть доступ</button>
        </div>
      `,
    );
  if (!F.scr && !a)
    return shell(
      APP[0],
      [],
      markup`
        <div class="login">
          <div class="pic">${PH.scene(APP[2])}</div>
          <h1>${PITCH[R][0]}</h1>
          <p>${PITCH[R][1]}</p>
          <button class="btn hot wide" data-a="scr" data-v="join">Хочу работать</button>
          <button class="btn lite wide" data-a="scr" data-v="login">Войти</button>${install()}
        </div>
      `,
    );
  if (a && !F.lphone) F.lphone = a.phone;
  return shell(
    APP[0],
    [],
    markup`
      <div class="login">
        <div class="pic">${PH.scene(APP[2])}</div>
        ${
          a?.status === 'approved'
            ? '<h1>Вас приняли!</h1><p>Введите PIN, который придумали в заявке.</p>'
            : a?.status === 'rejected'
              ? markup`
          <h1>Заявку отклонили</h1>
          <p>${esc(a.why) || 'Причину можно узнать у администратора.'}</p>
          <button class="btn hot wide" data-a="scr" data-v="join">Отправить снова</button>
        `
              : '<h1>Вход</h1>'
        }
        <form class="stack-v">
          ${inp('lphone', 'Телефон', { type: 'tel', ph: '+380', attr: 'inputmode="tel" autocomplete="tel"' })}${pinf('pin', 'PIN, 6 цифр')}
          <button class="btn ${a?.status === 'rejected' ? '' : 'hot'} wide" type="submit" data-a="login">Войти</button>
        </form>
        ${a ? '' : '<button class="btn lite" data-a="scr" data-v="join">Подать заявку</button>'}
      </div>
    `,
  );
};
const joinForm = () => {
  const kind = KS.includes(F.akind) ? F.akind : (F.akind = KS[0]),
    firm = !['courier', 'driver'].includes(kind),
    cos = Store.partners().filter(p => p.kind === 'taxi' && !p.demo);
  return shell(
    'Заявка',
    [],
    markup`
      <form class="login">
        <button type="button" class="back" data-a="scr" data-v="">${ico('back')}
          <span>Назад</span>
        </button>
        <h1>
          ${{ courier: 'Стать курьером', driver: 'Стать водителем', taxi: 'Подключить службу такси', restaurant: 'Подключить заведение' }[R] || 'Стать партнёром'}
        </h1>
        ${
          KS.length > 1
            ? sel(
                'akind',
                'Чем занимаетесь',
                KS.map(k => [
                  k,
                  {
                    food: 'Ресторан или кафе',
                    shop: 'Магазин',
                    auto: 'Автосервис',
                    home: 'Мастер, ремонт, уборка',
                    care: 'Услуги и красота',
                    fun: 'Отдых и развлечения',
                  }[k],
                ]),
              )
            : ''
        }${inp('aname', firm ? 'Название' : 'Имя и фамилия', {
          attr: firm ? '' : 'autocomplete="name"',
        })}${inp('aphone', 'Телефон', { type: 'tel', ph: '+380', attr: 'inputmode="tel" autocomplete="tel"' })}
        ${
          kind === 'driver'
            ? markup`${inp('acar', 'Марка и модель', { ph: 'Skoda Octavia' })}
          <div class="two">${inp(
            'acolor',
            'Цвет',
          )}${inp('aplate', 'Номер машины', { attr: 'autocapitalize="characters"' })}
          </div>
          ${cos.length ? sel('aco', 'Служба такси', [['', 'Работаю сам'], ...cos.map(c => [c.id, c.name])]) : ''}
        `
            : kind === 'courier'
              ? sel(
                  'amove',
                  'На чём доставляете',
                  ['Велосипед', 'Скутер', 'Самокат', 'Автомобиль', 'Пешком'].map(x => [x, trs(x)]),
                )
              : inp('aaddr', 'Адрес')
        }
        ${area('aabout', firm ? 'Коротко о вас' : 'Когда можете работать', firm ? 'Что делаете и чем отличаетесь' : 'Например, будни после 17:00')}${pinf('apin', 'Придумайте PIN, 6 цифр')}
        <p class="sm mute">По телефону и PIN вы будете входить. ${kind === 'driver' ? 'Перед началом работы администратор попросит показать права, техпаспорт и страховку.' : 'Данные увидит только администратор.'}</p>
        <a class="more" href="/privacy/">Как мы храним данные</a>
        <button class="btn hot wide" type="submit" data-a="send-app">Отправить заявку</button>
      </form>
    `,
  );
};
Object.assign(acts, {
  scr: v => {
    F.scr = v;
    scrollTo(0, 0);
  },
  push: async () => {
    await Store.pushOn();
    toast('Уведомления включены');
  },
  login: async () => {
    need(String(F.lphone || '').replace(/\D/g, '').length >= 9, 'Проверьте номер телефона', 'lphone');
    need(/^\d{6}$/.test(F.pin || ''), 'Введите 6 цифр', 'pin');
    await Store.login({ route: R, phone: F.lphone, pin: F.pin });
    F.pin = '';
    F.scr = '';
    S.tab = '';
    document.activeElement?.blur();
  },
  'send-app': async () => {
    need(F.aname?.trim(), 'Укажите имя или название', 'aname');
    need(String(F.aphone || '').replace(/\D/g, '').length >= 9, 'Проверьте номер телефона', 'aphone');
    if (F.akind === 'driver') {
      need(F.acar?.trim(), 'Укажите машину', 'acar');
      need(F.aplate?.trim(), 'Укажите номер машины', 'aplate');
    }
    need(/^\d{6}$/.test(F.apin || ''), 'PIN состоит из 6 цифр', 'apin');
    await Store.post('apply', {
      kind: F.akind,
      name: F.aname,
      phone: F.aphone,
      about: F.aabout,
      addr: F.aaddr,
      car: F.acar,
      color: F.acolor,
      plate: F.aplate,
      move: F.akind === 'courier' ? F.amove || 'Велосипед' : '',
      co: F.aco,
      pin: F.apin,
    });
    F.lphone = F.aphone;
    F.apin = '';
    F.scr = '';
    toast('Заявка отправлена');
    scrollTo(0, 0);
  },
  out: async () => {
    stopGeo();
    await Store.logout();
    S.tab = '';
    F.scr = 'login';
    F._p = '';
  },
  mypin: async () => {
    await Store.post('pin', { pin: F.npin || '' });
    F.npin = '';
    toast('PIN изменён');
  },
  onoff: async () => {
    const p = me();
    if (!p.online) {
      await startGeo();
      SC.ding();
    } else {
      need(!mineNow(p).length, 'Сначала завершите взятые заказы');
      stopGeo();
    }
    await Store.write('partners', p.id, { online: !p.online });
  },
});
document.addEventListener('submit', e => {
  e.preventDefault();
  e.target.querySelector('[type=submit]')?.click();
});

export { gate };
