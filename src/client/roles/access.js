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
  courier: [
    'Deliver when it suits you',
    'See the restaurant, the route and your pay before you take an order.',
  ],
  driver: [
    'Rides without a dispatcher',
    'Price and route are known in advance. Go online and orders come to you.',
  ],
  restaurant: ['Orders straight to the kitchen', 'Menu, stop list, tables and money in one place.'],
  taxi: ['Your company in the app', 'Your own rates, your own drivers, every ride in view.'],
  partner: ['Customers find you themselves', 'Requests with address, time and price.'],
};
const last = () => Store.apps().filter(a => KS.includes(a.kind))[0];
const gate = () => {
  if (!Store.D.ver)
    return shell(
      APP[0],
      [],
      empty(APP[2], 'Connecting…', 'If the screen does not change, check your internet connection.'),
    );
  const a = last();
  if (F.scr === 'join') return joinForm();
  if (a?.status === 'pending' && F.scr !== 'login')
    return shell(
      APP[0],
      [],
      markup`
        <div class="login">
          <div class="pic">${PH.scene(APP[2])}</div>
          <h1>Your application is being checked</h1>
          <p>The administrator will check your details and open access. This screen updates by itself.</p>
          <div class="box">
            <div class="line">
              <span>Who</span>
              <b>${esc(a.name)}</b>
            </div>
            <div class="line">
              <span>Phone</span>
              <b>${esc(a.phone)}</b>
            </div>
          </div>
          ${Store.pushIs() ? '<p class="ok">We will tell you when there is an answer.</p>' : `<button class="btn" data-a="push">${ico('bell')}<span>Tell me when I am approved</span></button>`}
          <button class="btn lite" data-a="scr" data-v="login">I already have access</button>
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
          <button class="btn hot wide" data-a="scr" data-v="join">I want to work</button>
          <button class="btn lite wide" data-a="scr" data-v="login">Sign in</button>${install()}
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
            ? '<h1>You are approved!</h1><p>Enter the PIN you chose in the application.</p>'
            : a?.status === 'rejected'
              ? markup`
          <h1>Application declined</h1>
          <p>${esc(a.why) || 'Ask the administrator for the reason.'}</p>
          <button class="btn hot wide" data-a="scr" data-v="join">Send again</button>
        `
              : '<h1>Sign in</h1>'
        }
        <form class="stack-v">
          ${inp('lphone', 'Phone', { type: 'tel', ph: '+49', attr: 'inputmode="tel" autocomplete="tel"' })}${pinf('pin', 'PIN, 6 digits')}
          <button class="btn ${a?.status === 'rejected' ? '' : 'hot'} wide" type="submit" data-a="login">Sign in</button>
        </form>
        ${a ? '' : '<button class="btn lite" data-a="scr" data-v="join">Apply</button>'}
      </div>
    `,
  );
};
const joinForm = () => {
  const kind = KS.includes(F.akind) ? F.akind : (F.akind = KS[0]),
    firm = !['courier', 'driver'].includes(kind),
    cos = Store.partners().filter(p => p.kind === 'taxi' && !p.demo);
  return shell(
    'Application',
    [],
    markup`
      <form class="login">
        <button type="button" class="back" data-a="scr" data-v="">${ico('back')}
          <span>Back</span>
        </button>
        <h1>
          ${{ courier: 'Become a courier', driver: 'Become a driver', taxi: 'Connect a taxi company', restaurant: 'Connect a business' }[R] || 'Become a partner'}
        </h1>
        ${
          KS.length > 1
            ? sel(
                'akind',
                'What you do',
                KS.map(k => [
                  k,
                  {
                    food: 'Restaurant or cafe',
                    shop: 'Shop',
                    auto: 'Car service',
                    home: 'Handyman, repairs, cleaning',
                    care: 'Services and beauty',
                    fun: 'Leisure and entertainment',
                  }[k],
                ]),
              )
            : ''
        }${inp('aname', firm ? 'Name' : 'Full name', {
          attr: firm ? '' : 'autocomplete="name"',
        })}${inp('aphone', 'Phone', { type: 'tel', ph: '+49', attr: 'inputmode="tel" autocomplete="tel"' })}
        ${
          kind === 'driver'
            ? markup`${inp('acar', 'Make and model', { ph: 'Skoda Octavia' })}
          <div class="two">${inp(
            'acolor',
            'Colour',
          )}${inp('aplate', 'Plate number', { attr: 'autocapitalize="characters"' })}
          </div>
          ${cos.length ? sel('aco', 'Taxi company', [['', 'I work on my own'], ...cos.map(c => [c.id, c.name])]) : ''}
        `
            : kind === 'courier'
              ? sel(
                  'amove',
                  'How you deliver',
                  ['Bicycle', 'Scooter', 'Kick scooter', 'Car', 'On foot'].map(x => [x, trs(x)]),
                )
              : inp('aaddr', 'Address')
        }
        ${area('aabout', firm ? 'Briefly about you' : 'When you can work', firm ? 'What you do and what makes you different' : 'For example, weekdays after 17:00')}${pinf('apin', 'Choose a PIN, 6 digits')}
        <p class="sm mute">You will sign in with your phone number and PIN. ${kind === 'driver' ? 'Before you start, the administrator will ask to see your licence, registration and insurance.' : 'Only the administrator will see this data.'}</p>
        <a class="more" href="privacy/">How we store data</a>
        <button class="btn hot wide" type="submit" data-a="send-app">Send request</button>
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
    toast('Notifications are on');
  },
  login: async () => {
    need(String(F.lphone || '').replace(/\D/g, '').length >= 9, 'Check the phone number', 'lphone');
    need(/^\d{6}$/.test(F.pin || ''), 'Enter 6 digits', 'pin');
    await Store.login({ route: R, phone: F.lphone, pin: F.pin });
    F.pin = '';
    F.scr = '';
    S.tab = '';
    document.activeElement?.blur();
  },
  'send-app': async () => {
    need(F.aname?.trim(), 'Enter a name', 'aname');
    need(String(F.aphone || '').replace(/\D/g, '').length >= 9, 'Check the phone number', 'aphone');
    if (F.akind === 'driver') {
      need(F.acar?.trim(), 'Enter the car', 'acar');
      need(F.aplate?.trim(), 'Enter the plate number', 'aplate');
    }
    need(/^\d{6}$/.test(F.apin || ''), 'The PIN has 6 digits', 'apin');
    await Store.post('apply', {
      kind: F.akind,
      name: F.aname,
      phone: F.aphone,
      about: F.aabout,
      addr: F.aaddr,
      car: F.acar,
      color: F.acolor,
      plate: F.aplate,
      move: F.akind === 'courier' ? F.amove || 'Bicycle' : '',
      co: F.aco,
      pin: F.apin,
    });
    F.lphone = F.aphone;
    F.apin = '';
    F.scr = '';
    toast('Application sent');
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
    toast('PIN changed');
  },
  onoff: async () => {
    const p = me();
    if (!p.online) {
      await startGeo();
      SC.ding();
    } else {
      need(!mineNow(p).length, 'Finish the orders you have taken first');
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
