/* The four phones of the story. Screens list the steps they belong to; stage.js switches them. */
import { markup } from '../src/client/core/markup.js';

const ROUTE = 'M62 232 L62 186 L118 172 L132 112 L196 96 L238 58';

const map = (id, mover) => markup`
  <svg class="map" viewBox="34 -66 232 390" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect y="-70" width="300" height="400" fill="#e9eef2"/>
    <path d="M-10 262C60 250 92 268 150 252S250 214 310 226V282C250 268 210 296 150 306S60 300-10 318z" fill="#a9d3e6"/>
    <path d="M206 128h80v62h-80z" fill="#c9e2c1"/>
    <path d="M12 20h66v50H12zM92 14h58v40H92zM14 88h40v58H14zM148 128h38v44h-38zM212 14h26v28h-26zM256 70h34v40h-34zM86 196h62v32H86zM76 84h36v66H76zM74-52h48v44H74zM142-56h56v40h-56zM252-40h40v34h-40zM36-50h16v60H36zM150 20h30v52h-30z" fill="#d6dde4"/>
    <path d="M0 78H140L196 96 300 116M62-70V330M132 112V-70M0-2H300M118 172L300 204M196 96L186 210M238 58V-70M238 58L300 50M0 186H62L118 172 132 112" fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="round"/>
    <path class="route" id="${id}" d="${ROUTE}" fill="none" stroke="#1f6feb" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="62" cy="232" r="9" fill="#14213a"/><circle cx="62" cy="232" r="3.500" fill="#fff"/>
    <path d="M238 60c10-13 14-19 14-26a14 14 0 0 0-28 0c0 7 4 13 14 26z" fill="#e2452f"/><circle cx="238" cy="34" r="5" fill="#fff"/>
    <g class="mover" data-path="${id}" data-steps="${mover.steps}">
      <circle r="17" fill="#fff"/><circle r="14" fill="#ffc81f"/>${mover.icon}
    </g>
  </svg>
`;

const BIKE =
  '<g fill="none" stroke="#14213a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="-6" cy="3" r="4"/><circle cx="6" cy="3" r="4"/><path d="M-6 3L-2-4H4L6 3M-2-4L1 3H-6M3-7H5"/></g>';
const CAR =
  '<g fill="#14213a"><path d="M-9 4V-1l3-1 3-4H4l3 4 2 1v5z"/><circle cx="-5" cy="4" r="2.400"/><circle cx="5" cy="4" r="2.400"/></g>';

const screen = (steps, body, kind = '') => `<div class="scr ${kind}" data-on="${steps}">${body}</div>`;
const button = (text, steps = '') => `<b class="b"${steps && ` data-tap="${steps}"`}>${text}</b>`;

const lock = t => markup`
  <div class="lock">
    <time data-clock>19:02</time>
    <span>${t.asleep}</span>
  </div>
`;

const phone = (index, name, t, body) => markup`
  <figure class="ph" data-phone="${index}">
    <div class="dev">
      <div class="glass">${body}${lock(t)}</div>
    </div>
    <figcaption>${name}</figcaption>
  </figure>
`;

const dish = (img, name, text, price, count) => markup`
  <div class="dish">
    <img src="%ROOT%img/dish-${img}.webp" width="120" height="120" alt="" loading="lazy" decoding="async">
    <p><b>${name}</b><small>${text}</small><em>${price}</em></p>
    <i class="${count ? 'cnt' : 'add'}">${count || '+'}</i>
  </div>
`;

const status = (title, text, share) => markup`
  <div class="card">
    <h4>${title}</h4>
    <p>${text}</p>
    <div class="bar" style="--p:${share}"><i></i></div>
  </div>
`;

const customer = (t, price) =>
  [
    screen(
      '0',
      markup`
    <div class="cover"><img src="%ROOT%img/dish-burger.webp" width="300" height="160" alt="" loading="lazy" decoding="async"></div>
    <h3>Bistro Lindenhof</h3>
    <p class="mut">${t.menu}, ${t.eta}</p>
    ${dish('classic', t.burger, t.burgerText, price(9.8), 2)}
    ${dish('bbq', t.bbq, t.bbqText, price(11.4))}
    ${dish('fries', t.fries, t.friesText, price(3.9), 1)}
    ${button(`${t.cart} ${price(26.4)}`, '0')}
  `,
    ),
    screen(
      '1',
      `<div class="mid"><span class="pulse"></span><h3>${t.sent}</h3><p class="mut">${t.waiting}</p></div>`,
    ),
    screen(
      '2 3',
      markup`
    <div class="cover tall"><img src="%ROOT%img/chef-s.webp" width="300" height="300" alt="" loading="lazy" decoding="async"></div>
    ${status(t.cooking, t.ready, '45%')}
  `,
    ),
    screen('4', map('r-a', { steps: '4', icon: BIKE }) + status(t.onway, t.arrives, '78%')),
    screen(
      '5',
      markup`
    <div class="cover tall"><img src="%ROOT%img/dinner-s.webp" width="300" height="300" alt="" loading="lazy" decoding="async"></div>
    <div class="card"><h4>${t.done}</h4><p>${t.rate}</p><p class="stars" aria-hidden="true">★★★★★</p></div>
  `,
    ),
    screen(
      '6 7',
      markup`
    ${map('r-b', { steps: '', icon: CAR })}
    <div class="card low">
      <h4>${t.ride}</h4>
      <p class="opt on"><b>Flussfunk</b><em>${price(7.4)}</em></p>
      <p class="opt"><b>Taxi Altstadt</b><em>${price(7.9)}</em></p>
      <p class="opt"><b>Komet Mobil</b><em>${price(8.1)}</em></p>
      ${button(`${t.call} ${price(7.4)}`, '6')}
    </div>
  `,
    ),
    screen('8', map('r-c', { steps: '8', icon: CAR }) + status(t.there, t.car, '60%')),
  ].join('');

const ticket = (t, tag, foot) => markup`
  <div class="tick">
    <p class="row"><b>${t.no} 4783</b><span>${tag}</span></p>
    <p>2 × ${t.burger}<br>1 × ${t.fries}</p>
    ${foot}
  </div>
`;

const total = (label, value) => `<p class="tot">${label}<b>${value}</b></p>`;

const kitchen = (t, price) =>
  [
    screen(
      '1',
      markup`
    <h3>${t.fresh}</h3>
    ${ticket(t, 'Alex', `<p class="mut">${t.accept}</p><p class="mins"><b class="b" data-tap="1">15 ${t.min}</b><b class="b">30 ${t.min}</b></p>`)}
    ${total(t.today, price(312.4))}
  `,
      'work',
    ),
    screen(
      '2 3',
      `<h3>${t.inKitchen}</h3>${ticket(t, '19:18', '<div class="bar run"><i></i></div>')}${total(t.today, price(312.4))}`,
      'work',
    ),
    screen(
      '4 5',
      markup`
    <h3>${t.handed}</h3>
    ${ticket(t, t.paid, '')}
    <div class="tick dim"><p class="row"><b>${t.no} 4784</b><span>${t.next}</span></p><p>1 × ${t.bbq}</p></div>
    ${total(t.today, price(335.9))}
  `,
      'work',
    ),
  ].join('');

const courier = (t, price) =>
  [
    screen(
      '2',
      markup`
    <h3>${t.offer}</h3>
    <div class="tick"><p class="sum">${price(2.9)}</p><p><b>Bistro Lindenhof</b><br>${t.trip}</p>${button(t.take, '2')}</div>
    ${total(t.today, price(8.7))}
  `,
      'work',
    ),
    screen(
      '3',
      map('r-d', { steps: '', icon: BIKE }) +
        `<div class="card"><h4>${t.collect}</h4><p>Bistro Lindenhof</p></div>`,
    ),
    screen(
      '4',
      map('r-e', { steps: '4', icon: BIKE }) +
        `<div class="card"><h4>${t.deliver}</h4><p>${t.street}</p></div>`,
    ),
    screen(
      '5',
      `<div class="mid"><h3>${t.earned}</h3><p class="sum">${price(11.6)}</p><p class="mut">+ ${price(2.9)}</p></div>`,
      'work',
    ),
  ].join('');

const driver = (t, price) =>
  [
    screen(
      '7',
      markup`
    <h3>${t.newRide}</h3>
    <div class="tick"><p class="sum">${price(7.4)}</p><p><b>${t.from}</b><br>${t.to}<br>${t.trip}</p>${button(t.take, '7')}</div>
    ${total(t.today, price(96.2))}
  `,
      'work',
    ),
    screen(
      '8',
      map('r-f', { steps: '8', icon: CAR }) +
        `<div class="card"><h4>${t.accepted}</h4><p>${t.from}</p></div>`,
    ),
  ].join('');

const phones = c => {
  const money = new Intl.NumberFormat(c.lang === 'de' ? 'de-DE' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
  });
  const price = amount => money.format(amount);
  const screens = [customer(c.ui, price), kitchen(c.ui, price), courier(c.ui, price), driver(c.ui, price)];
  return screens.map((body, i) => phone(i, c.story.roles[i], c.ui, body)).join('');
};

export { phones };
