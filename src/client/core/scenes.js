/* Animated scenes: plain SVG, motion lives in scenes.css. Every scene is 400×240. */
const r = (x, y, w, h, f, rx = 0, c = '', s = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"${c && ` class="${c}"`}${s && ` style="${s}"`}/>`;
const c = (x, y, q, f, k = '', s = '') =>
  `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"${k && ` class="${k}"`}${s && ` style="${s}"`}/>`;
const p = (d, f, k = '', extra = '') => `<path d="${d}" fill="${f}"${k && ` class="${k}"`} ${extra}/>`;
const l = (d, s, w, k = '', extra = '') =>
  `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${k && ` class="${k}"`} ${extra}/>`;
const g = (k, h, t = '') => `<g${t && ` transform="${t}"`}><g class="${k}">${h}</g></g>`;
const at = (x, y, h, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const INK = '#1d1330';

const wheel = (x, y = 0, q = 12) =>
  at(
    x,
    y,
    `<g class="spin">${c(0, 0, q, '#241b33')}${c(0, 0, q * 0.55, '#d9dbe6')}${l(`M${-q * 0.45} 0H${q * 0.45}M0 ${-q * 0.45}V${q * 0.45}`, '#8a8da3', 2)}</g>`,
  );
const body = col =>
  p('M-62-10c-2-14 4-20 16-22l12-2c10-16 20-22 34-22h14c14 0 24 8 32 21l12 3c8 2 10 8 9 22z', col) +
  p('M-62-10h129v3a4 4 0 0 1-4 4H-58a4 4 0 0 1-4-4z', '#0002') +
  p('M-25-34c7-11 14-15 25-15h2v15z', '#cfeefd') +
  p('M8-49h7c10 0 16 5 23 15H8z', '#cfeefd') +
  r(62, -26, 6, 7, '#fff3b0', 2) +
  r(-63, -26, 5, 7, '#ff5a4d', 2) +
  l('M5-32V-12', '#0002', 2);
const car = (col, taxi) =>
  body(col) +
  (taxi
    ? r(-10, -66, 26, 11, '#fff', 3) +
      seq(4, i => r(-8 + i * 6, -63, 3, 5, INK)) +
      seq(9, i => r(-52 + i * 12, -20, 6, 5, INK))
    : '') +
  wheel(-34, -3) +
  wheel(38, -3);
const scooter = () =>
  l('M-20-4L-6-22H14L26-4', '#ff4a3d', 7) +
  l('M22-6L14-42H22', INK, 4) +
  r(-34, -50, 28, 26, '#ffcf1a', 4) +
  r(-34, -40, 28, 4, INK) +
  l('M0-24L2-44', '#2f6bff', 13) +
  l('M3-42L16-36', '#2f6bff', 6) +
  l('M0-24L12-20V-8', INK, 7) +
  c(4, -58, 9, '#f2b98d') +
  p('M-6-59a10 10 0 0 1 20 0z', '#ff4a3d') +
  wheel(-22, -3, 10) +
  wheel(27, -3, 10);
const wave = (y, col, k, a = 7) =>
  `<path class="${k}" fill="${col}" d="M-80 ${y}${seq(9, () => `q20 ${-a} 40 0t40 0`)}V260H-80z"/>`;
const steam = (x, y) =>
  seq(3, i =>
    l(`M${x + i * 26} ${y}q-9-12 0-24t0-24`, '#fff', 6, 'steam', `style="animation-delay:${i * 0.5}s"`),
  );
const flame = (x, y, s = 1, d = 0) =>
  at(
    x,
    y,
    `<g class="flame" style="animation-delay:${d}s">${p('M0 0c-14 0-18-14-10-24 2 6 6 6 6 0 0-9 4-14 8-18 0 10 14 16 12 30C15-4 8 0 0 0z', '#ff6b2c')}${p('M0 0c-7 0-9-8-4-14 2 4 4 2 5-3 5 5 8 9 6 13C6-1 4 0 0 0z', '#ffd84a')}</g>`,
    s,
  );
const man = (x, y, shirt, extra = '', skin = '#f2b98d') =>
  at(
    x,
    y,
    l('M-6 0V-26M6 0V-26', INK, 9) +
      r(-14, -62, 28, 40, shirt, 10) +
      c(0, -76, 13, skin) +
      p('M-13-78a13 13 0 0 1 26 0c-8-6-18-6-26 0z', '#5a3522') +
      extra,
  );
const bg = f => r(0, 0, 400, 240, f);
const tree = (x, y, s = 1) =>
  at(
    x,
    y,
    r(-4, -30, 8, 30, '#8a5a34') +
      c(0, -46, 24, '#3f9a5f') +
      c(-12, -36, 16, '#36864f') +
      c(9, -52, 14, '#57b475'),
    s,
  );

const S = {
  sushi: () =>
    bg('#ff8f6b') +
    r(70, 60, 260, 140, '#e9c27a', 8) +
    seq(13, i => r(70, 66 + i * 10, 260, 3, '#cfa254')) +
    `<g class="su-flat">${r(100, 82, 200, 96, '#1f3b30', 4, 'su-nori')}${r(108, 88, 184, 74, '#fffaf0', 6, 'su-rice')}${r(108, 108, 184, 14, '#ff7d52', 5, 'su-f1')}${r(108, 125, 184, 9, '#62b257', 4, 'su-f2')}${r(108, 136, 184, 9, '#fff1c9', 4, 'su-f3')}</g>` +
    seq(
      6,
      i =>
        `<g class="su-cut" style="--x:${(i - 2.5) * 12}px">${r(100 + i * 33.4, 112, 33.6, 44, '#1f3b30', i === 0 || i === 5 ? 6 : 0)}${r(100 + i * 33.4, 118, 33.6, 5, '#365c4b')}</g>`,
    ) +
    seq(
      6,
      i =>
        `<g class="su-face" style="animation-delay:${i * 0.08}s">${c(86.5 + i * 45.4, 134, 23, '#1f3b30')}${c(86.5 + i * 45.4, 134, 19, '#fffaf0')}${c(81 + i * 45.4, 131, 7, '#ff7d52')}${c(92 + i * 45.4, 130, 5, '#62b257')}${c(88 + i * 45.4, 141, 5, '#ffe9ad')}</g>`,
    ),
  pizza: () =>
    bg('#ffcf1a') +
    c(200, 124, 104, '#a9672e') +
    c(200, 120, 100, '#c98345') +
    `<g class="pz-spin">${c(200, 120, 88, '#e8ad5b', 'pz-a')}${c(200, 120, 76, '#d23a24', 'pz-b')}${p('M200 48c40 0 70 28 70 70s-28 72-70 72-72-30-72-72 32-70 72-70z', '#ffe39a', 'pz-c')}` +
    [
      [170, 92],
      [226, 84],
      [240, 132],
      [196, 124],
      [160, 142],
      [212, 164],
    ]
      .map(
        ([x, y], i) =>
          `<g class="pz-t" style="animation-delay:${0.9 + i * 0.14}s">${c(x, y, 13, '#c22f1c')}${c(x - 4, y - 3, 3, '#e2573f')}${c(x + 4, y + 4, 2.5, '#e2573f')}</g>`,
      )
      .join('') +
    [
      [196, 92],
      [178, 118],
      [222, 112],
      [188, 160],
      [234, 156],
    ]
      .map(
        ([x, y], i) =>
          `<g class="pz-t" style="animation-delay:${1.6 + i * 0.1}s">${p(`M${x} ${y}q9-12 16 0q-8 10-16 0z`, '#3f9a4c')}</g>`,
      )
      .join('') +
    l('M200 32V208M112 120H288M138 58L262 182M262 58L138 182', '#b8632a', 2.5, 'pz-l') +
    '</g>',
  borsch: () =>
    bg('#ffd9d0') +
    r(0, 176, 400, 64, '#e86a55') +
    steam(172, 92) +
    `<ellipse cx="200" cy="196" rx="126" ry="14" fill="#c44d3b"/>` +
    p('M92 112h216c0 54-40 86-108 86S92 166 92 112z', '#fff') +
    p('M92 112h216c0 8-1 14-3 20H95c-2-6-3-12-3-20z', '#2f6bff') +
    `<ellipse cx="200" cy="112" rx="108" ry="26" fill="#fff"/><ellipse cx="200" cy="113" rx="97" ry="20" fill="#b3202a"/>` +
    g(
      'bob',
      `<ellipse cx="200" cy="110" rx="26" ry="9" fill="#fff"/>${p('M184 110q16-12 30 0q-14 6-30 0z', '#ffe9e4')}`,
    ) +
    [
      [140, 112],
      [250, 118],
      [172, 122],
      [236, 104],
      [272, 110],
    ]
      .map(([x, y]) => p(`M${x} ${y}q6-8 13-1q-6 6-13 1z`, '#4da250'))
      .join('') +
    at(
      330,
      190,
      `<ellipse rx="30" ry="17" cy="-10" fill="#d89040"/>${l('M-16-16l8 8M-2-20l6 8M12-16l6 6', '#fff3', 3)}`,
    ),
  burger: () =>
    bg('#4b2a63') +
    `<ellipse cx="200" cy="214" rx="110" ry="10" fill="#33194a"/>` +
    [
      '<path d="M112 206v-14h176v14q0 8-10 8H122q-10 0-10-8z" fill="#d9903f"/>',
      p('M104 188h192q0 14-14 14H118q-14 0-14-14z', '#6b3417') + r(112, 184, 176, 6, '#874a25', 3),
      p('M106 176h188l-22 10-14 14-14-14H106z', '#ffc53a'),
      r(112, 160, 82, 13, '#e2412c', 6) + r(204, 160, 82, 13, '#e2412c', 6),
      l('M108 154q12 12 23 0t23 0 23 0 23 0 23 0 23 0 23 0 23 0', '#6cc04f', 9),
      p('M112 142c0-52 40-74 88-74s88 22 88 74q0 6-8 6H120q-8 0-8-6z', '#e8a04b') +
        [
          [160, 96],
          [196, 84],
          [232, 96],
          [178, 114],
          [220, 116],
          [252, 120],
          [146, 122],
        ]
          .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#fff0cf"/>`)
          .join(''),
    ]
      .map((h, i) => `<g class="bg-l" style="animation-delay:${i * 0.22}s">${h}</g>`)
      .join(''),
  shop: () =>
    bg('#8fd3f5') +
    r(0, 190, 400, 50, '#5cb4e2') +
    [
      r(150, 70, 34, 74, '#fff', 4) + r(150, 92, 34, 24, '#2f6bff'),
      p('M196 120c0-34 62-34 62 0v28h-62z', '#c98242') +
        l('M208 104l8 10M222 98l8 12M238 100l6 10', '#f0c386', 4),
      c(236, 92, 17, '#ff4a3d') + l('M236 76q2-10 10-10', '#3f9a4c', 4),
      p('M214 60q8-22 20-20t-4 22z', '#ff9a2e') + l('M230 42l10-14M228 42l-2-14', '#3f9a4c', 4),
    ]
      .map((h, i) => `<g class="drop" style="animation-delay:${i * 0.45}s">${h}</g>`)
      .join('') +
    l('M128 134C132 60 268 60 272 134', '#ff4a3d', 8) +
    p('M112 132h176l-16 74q-2 8-10 8H138q-8 0-10-8z', '#ff4a3d') +
    seq(5, i => r(138 + i * 27, 150, 10, 46, '#c92d22', 5)),
  taxi: (col = '#ffcf1a') =>
    bg('#8fd3f5') +
    c(330, 50, 24, '#fff3b0') +
    `<g class="pan">${seq(12, i => {
      const h = [90, 120, 74, 104, 84, 130][i % 6];
      return (
        r(i * 66, 180 - h, 58, h, ['#ff9e7d', '#fff', '#ffd9cc', '#5fa9d8', '#ffe08a', '#f7b7c2'][i % 6]) +
        seq(6, k => r(i * 66 + 9 + (k % 3) * 15, 192 - h + (k > 2 ? 24 : 0), 9, 13, '#2b5f86', 1))
      );
    })}</g>` +
    r(0, 178, 400, 14, '#d8dbe6') +
    r(0, 190, 400, 50, '#3a3350') +
    `<g class="dash">${seq(12, i => r(i * 60, 214, 34, 4, '#fff', 2))}</g>` +
    `<g class="tx-in">${at(190, 212, `<g class="bounce">${car(col, 1)}</g>`, 1.35)}</g>` +
    `<g class="tx-pin">${p('M322 150c-14-18-20-26-20-36a20 20 0 0 1 40 0c0 10-6 18-20 36z', '#ff4a3d')}${c(322, 113, 8, '#fff')}</g>`,
  lift: () =>
    bg('#bfe0ff') +
    r(0, 196, 400, 44, '#6d7fa6') +
    r(24, 20, 90, 56, '#fff', 6) +
    l('M40 62V36M56 62l8-26M82 62V44M96 62V34', '#2f6bff', 6) +
    r(96, 40, 16, 158, '#ff4a3d', 3) +
    r(288, 40, 16, 158, '#ff4a3d', 3) +
    `<g class="lf-up">${r(112, 188, 60, 8, '#ffcf1a', 3)}${r(228, 188, 60, 8, '#ffcf1a', 3)}${`<g class="lf-car">${at(200, 190, car('#2f6bff'), 1.15)}</g>`}</g>` +
    `<g class="lf-man">${man(200, 214, '#ffcf1a', `<g class="wrench">${l('M12-54L30-84', '#f2b98d', 7)}${l('M30-84l6-16', '#9aa3bb', 7)}</g>`)}</g>`,
  tire: () =>
    bg('#ffd21f') +
    r(0, 200, 400, 40, '#e0ae00') +
    at(
      170,
      122,
      `<g class="spin slow">${c(0, 0, 84, '#241b33')}${seq(18, i => `<rect x="-6" y="-88" width="12" height="13" rx="2" fill="#241b33" transform="rotate(${i * 20})"/>`)}${c(0, 0, 54, '#e4e6ef')}${seq(5, i => `<path d="M-8-14L-10-46H10L8-14z" fill="#8f94ab" transform="rotate(${i * 72})"/>`)}${c(0, 0, 16, '#5b5f78')}${seq(5, i => `<circle cx="0" cy="-9" r="3" fill="#fff" transform="rotate(${i * 72})"/>`)}</g>`,
    ) +
    `<g class="wr-tool">${r(268, 104, 92, 34, '#ff4a3d', 8)}${r(252, 114, 20, 14, '#8f94ab')}${p('M318 134h30l8 56h-32z', '#c92d22')}</g>` +
    seq(3, i =>
      l(`M${254 - i * 5} ${98 - i * 9}l-14-10`, '#fff', 4, 'blink', `style="animation-delay:${i * 0.15}s"`),
    ),
  battery: () =>
    bg('#241b45') +
    r(0, 196, 400, 44, '#171030') +
    `<path class="beam" d="M168 156L-40 110V240z" fill="#fff3a6"/>` +
    `<g transform="translate(250 200) scale(-1.3 1.3)">${car('#ff4a3d')}</g>` +
    r(40, 160, 74, 46, '#3b82f6', 5) +
    r(50, 151, 12, 10, '#ff4a3d') +
    r(92, 151, 12, 10, '#111') +
    l('M56 150C70 90 150 90 190 146', '#ff4a3d', 5) +
    l('M98 150C112 112 160 112 200 150', '#0a0716', 5) +
    p('M80 166l-14 20h11l-5 16 17-22H77z', '#ffd21f', 'blink') +
    [
      [60, 138],
      [190, 136],
      [102, 140],
    ]
      .map(([x, y], i) =>
        l(
          `M${x} ${y}l-6-10M${x + 6} ${y}l6-12M${x + 10} ${y + 6}l12-4`,
          '#ffe14d',
          3,
          'blink',
          `style="animation-delay:${i * 0.2}s"`,
        ),
      )
      .join(''),
  tow: () =>
    bg('#ff9e7d') +
    c(320, 56, 28, '#ffe08a') +
    p('M0 180Q90 110 180 160T400 140V240H0z', '#e5735a') +
    r(0, 196, 400, 44, '#3a3350') +
    `<g class="dash">${seq(12, i => r(i * 60, 218, 34, 4, '#fff', 2))}</g>` +
    `<g class="tw-go">${r(120, 168, 200, 12, '#ffcf1a', 3)}${p('M120 168l-44 30h20l34-20z', '#e0ae00')}${p('M318 180v-52h36q8 0 13 9l15 27q4 6 4 14v18h-68z', '#ffcf1a')}${p('M330 138h24l14 26h-38z', '#cfeefd')}${r(334, 116, 20, 9, '#2f6bff', 4, 'blink')}${l('M310 166V122L262 150', INK, 4)}<g class="tw-car">${at(206, 170, car('#6d7fa6'), 0.95)}</g>${wheel(160, 196, 14)}${wheel(196, 196, 14)}${wheel(352, 196, 14)}</g>`,
  wash: () =>
    bg('#5cd0e6') +
    r(0, 200, 400, 40, '#2ba3bd') +
    at(200, 204, car('#ff4a3d'), 1.6) +
    `<g class="ws-br">${r(180, 0, 40, 200, '#2f6bff', 18)}${seq(10, i => l(`M172 ${14 + i * 19}h56`, '#8db4ff', 5))}</g>` +
    seq(16, i =>
      c(
        80 + ((i * 53) % 250),
        110 + ((i * 37) % 80),
        6 + (i % 4) * 3,
        '#fffd',
        'bub',
        `animation-delay:${(i % 8) * 0.3}s`,
      ),
    ) +
    seq(8, i => l(`M${50 + i * 44} 10l-6 26`, '#fff', 4, 'rain', `style="animation-delay:${i * 0.13}s"`)),
  fuel: () =>
    bg('#ffe08a') +
    r(0, 196, 400, 44, '#e0b13c') +
    r(40, 26, 200, 18, '#ff4a3d', 4) +
    r(60, 72, 84, 126, '#ff4a3d', 8) +
    r(72, 84, 60, 38, INK, 4) +
    `<g class="fu-n">${seq(3, i => `<text x="${80 + i * 16}" y="110" font-size="20" font-weight="700" fill="#7dffb2">${[2, 8, 5][i]}</text>`)}</g>` +
    r(84, 134, 36, 10, '#fff', 3) +
    l('M144 96C186 100 160 180 196 176L206 164', INK, 6) +
    at(290, 200, car('#2f6bff'), 1.35) +
    p('M170 60q12 16 0 24q-12-8 0-24z', '#ff8a3d', 'bob'),
  plumb: () =>
    bg('#9fe0e8') +
    r(0, 0, 400, 240, '#8ad2dc') +
    seq(5, i => l(`M0 ${i * 48 + 24}H400`, '#fff5', 2)) +
    seq(8, i => l(`M${i * 56 + 20} 0V240`, '#fff5', 2)) +
    p('M150 60h90q34 0 34 36v24h-26V98q0-12-12-12h-86z', '#dfe3ee') +
    r(136, 52, 18, 44, '#9aa3bb', 4) +
    r(186, 34, 14, 30, '#9aa3bb') +
    r(164, 24, 58, 13, '#ff4a3d', 6) +
    p('M261 128q12 18 0 26q-12-8 0-26z', '#2f8df0', 'drip') +
    p('M150 204h220v36H150z', '#fff') +
    r(140, 196, 240, 12, '#f2f5fb', 6) +
    `<ellipse class="rip" cx="261" cy="198" rx="24" ry="4" fill="none" stroke="#2f8df0" stroke-width="3"/>` +
    at(
      118,
      74,
      `<g class="wrench">${l('M0 0L-64 62', '#ff4a3d', 16)}${l('M16-18a18 18 0 1 0 6 26', '#5b5f78', 12)}</g>`,
    ),
  volt: () =>
    bg('#2b2152') +
    `<circle class="glow" cx="200" cy="106" r="96" fill="#ffe14d"/>` +
    l('M200 0V44', '#fff', 4) +
    r(184, 42, 32, 26, '#9aa3bb', 4) +
    `<g class="bulb">${p('M200 164c-32 0-46-24-46-46 0-24 20-34 24-52h44c4 18 24 28 24 52 0 22-14 46-46 46z', '#fff3a6')}</g>` +
    l('M184 118l8-20 8 20 8-20 8 20', '#ff8a3d', 4) +
    r(292, 146, 70, 70, '#fff', 12) +
    c(327, 181, 24, '#e4e6ef') +
    c(318, 181, 4, INK) +
    c(336, 181, 4, INK) +
    `<g class="plug">${r(60, 166, 52, 30, '#ff4a3d', 8)}${l('M112 175h16M112 187h16', '#d9dbe6', 5)}${l('M60 181C30 181 30 230 0 230', '#ff4a3d', 6)}</g>`,
  drill: () =>
    bg('#ffd9a8') +
    r(0, 206, 400, 34, '#c98242') +
    `<g class="shelf">${r(210, 84, 160, 14, '#a8642f', 3)}${r(226, 98, 8, 20, '#5b5f78')}${r(346, 98, 8, 20, '#5b5f78')}${r(232, 44, 14, 40, '#2f6bff')}${r(248, 36, 12, 48, '#ff4a3d')}${r(262, 48, 16, 36, '#3f9a5f')}${p('M306 84l6-26h28l6 26z', '#ffcf1a')}${p('M326 58q-20-24-4-32 0 14 6 18 8-14 18-8-2 14-20 22z', '#3f9a5f')}</g>` +
    `<g class="drl">${r(48, 118, 96, 38, '#ffcf1a', 10)}${p('M62 152h36l-8 56H56z', '#1d1330')}${r(144, 126, 22, 22, '#5b5f78', 3)}${l('M166 137h38', '#9aa3bb', 6)}${r(56, 126, 40, 8, '#e0ae00', 4)}</g>` +
    seq(5, i => c(214 + i * 4, 140 + i * 6, 3, '#c98242', 'dust', `animation-delay:${i * 0.12}s`)),
  clean: () =>
    bg('#ffb7c4') +
    r(90, 24, 220, 176, '#fff', 6) +
    r(102, 36, 94, 152, '#8fd3f5') +
    r(204, 36, 94, 152, '#8fd3f5') +
    p('M102 150q40-30 94 0v38h-94zM204 146q50-26 94 6v36h-94z', '#57b475') +
    c(262, 70, 15, '#fff3b0') +
    `<g class="dirt">${r(102, 36, 196, 152, '#a88f7d99')}</g>` +
    `<g class="sqg">${r(104, 36, 12, 152, '#1d1330', 3)}${r(110, 106, 60, 12, '#ff4a3d', 6)}</g>` +
    [
      [80, 60],
      [326, 90],
      [312, 190],
    ]
      .map(([x, y], i) =>
        p(
          `M${x} ${y - 14}l4 10 10 4-10 4-4 10-4-10-10-4 10-4z`,
          '#fff',
          'blink',
          `style="animation-delay:${i * 0.4}s"`,
        ),
      )
      .join(''),
  laser: () =>
    bg('#1b1040') +
    seq(5, i => r(20 + i * 84, 40 + (i % 2) * 40, 44, 200, i % 2 ? '#2c1b63' : '#3a2480', 4)) +
    r(0, 212, 400, 28, '#120a2c') +
    man(
      70,
      214,
      '#2f6bff',
      r(-9, -54, 18, 8, '#5cf2ff', 3, 'blink') +
        l('M8-50H34', '#f2b98d', 7) +
        r(30, -57, 30, 9, '#d9dbe6', 3),
    ) +
    `<g transform="translate(330 214) scale(-1 1)">${man(0, 0, '#ff4a3d', r(-9, -54, 18, 8, '#ffe14d', 3, 'blink') + l('M8-50H34', '#8d5a3b', 7) + r(30, -57, 30, 9, '#d9dbe6', 3), '#8d5a3b')}</g>` +
    l('M134 161H262', '#5cf2ff', 5, 'las1') +
    l('M266 161H138', '#ff5a8a', 5, 'las2') +
    seq(9, i => c(30 + i * 43, 26 + ((i * 29) % 50), 2, '#fff', 'blink', `animation-delay:${i * 0.2}s`)),
  boat: () =>
    bg('#ffb27d') +
    c(290, 104, 40, '#fff0a8') +
    p('M0 128Q70 78 150 116T400 96V150H0z', '#e5735a') +
    wave(136, '#3fb3c9', 'wv1') +
    `<path class="blink" d="M250 146h80M262 156h56M274 166h32" stroke="#fff0a8" stroke-width="4" stroke-linecap="round"/>` +
    `<g class="rock">${man(168, 176, '#ff4a3d')}${man(222, 176, '#ffcf1a', '', '#8d5a3b')}${p('M96 158h200q-14 38-40 38H136q-26 0-40-38z', '#8a4b2a')}${r(96, 156, 200, 8, '#c98242', 4)}${at(196, 162, `<g class="oar">${l('M-14-16L44 44', '#e9c27a', 6)}${p('M38 38l16 10-2 18-20-16z', '#e9c27a')}</g>`)}</g>` +
    wave(184, '#2a98b0', 'wv2') +
    wave(208, '#1d7f98', 'wv1'),
  grill: () =>
    bg('#2d5a4b') +
    seq(6, i =>
      p(
        `M${i * 80 - 20} 170l40-${100 + (i % 3) * 18} 40 ${100 + (i % 3) * 18}z`,
        i % 2 ? '#244a3e' : '#1f4136',
      ),
    ) +
    r(0, 170, 400, 70, '#3f7a4f') +
    seq(4, i => c(150 + i * 34, 60, 14, '#fff3', 'smoke', `animation-delay:${i * 0.7}s`)) +
    l('M120 170l-12 56M280 170l12 56', '#111', 8) +
    seq(7, i => flame(120 + i * 27, 158, 1, i * 0.13)) +
    p('M96 140h208l-14 36H110z', '#2a2338') +
    r(90, 134, 220, 10, '#4b4260', 3) +
    seq(3, i =>
      at(
        0,
        118 + i * 8,
        l('M70 0H330', '#d9dbe6', 3) +
          `<g>${seq(7, k => `<rect class="meat" style="animation-delay:${k * 0.1}s" x="${112 + k * 26}" y="-10" width="20" height="19" rx="6" fill="${k % 3 === 2 ? (i % 2 ? '#e2412c' : '#8fc75a') : '#a4502a'}"/>`)}</g>`,
      ),
    ),
  fish: () =>
    bg('#a9e3ef') +
    c(70, 50, 22, '#fff3b0') +
    p('M0 120Q100 70 200 108T400 90V150H0z', '#57b475') +
    `<g class="jump">${p('M0 0q22-20 48 0q-26 20-48 0z', '#ff8a3d')}${p('M2 0l-16-12v24z', '#ff8a3d')}${c(37, -3, 3, INK)}</g>` +
    wave(142, '#4aa6cf', 'wv1', 5) +
    r(0, 168, 118, 12, '#a8642f') +
    r(20, 180, 10, 60, '#7d4720') +
    r(90, 180, 10, 60, '#7d4720') +
    man(66, 170, '#3f7a4f') +
    l('M74 118L190 60', '#5a3522', 5) +
    l('M190 60Q250 80 258 158', '#fff', 1.6) +
    g('dip', c(258, 160, 9, '#fff') + p('M249 160a9 9 0 0 1 18 0z', '#ff4a3d')) +
    wave(176, '#2f86b3cc', 'wv2', 5) +
    `<ellipse class="rip" cx="258" cy="172" rx="24" ry="5" fill="none" stroke="#fff" stroke-width="3"/>` +
    r(0, 168, 118, 12, '#a8642f'),
  kids: () =>
    bg('#ffd21f') +
    [
      [60, 70, '#ff4a3d'],
      [100, 46, '#2f6bff'],
      [338, 60, '#ff7fa8'],
      [300, 40, '#35c4c0'],
    ]
      .map(
        ([x, y, q], i) =>
          `<g class="bob" style="animation-delay:${i * 0.4}s">${l(`M${x} ${y + 24}q8 30-4 60`, '#1d133055', 2)}<ellipse cx="${x}" cy="${y}" rx="20" ry="25" fill="${q}"/>${c(x - 6, y - 8, 4, '#fff8')}</g>`,
      )
      .join('') +
    l('M96 226l10-30M304 226l-10-30M150 230v-28M250 230v-28', '#5b5f78', 7) +
    `<ellipse cx="200" cy="198" rx="116" ry="17" fill="#2f6bff"/><ellipse class="tramp" cx="200" cy="196" rx="96" ry="11" fill="#1d1330"/>` +
    `<g class="hop">${man(166, 194, '#ff4a3d', l('M-12-54L-28-76M12-54L28-76', '#f2b98d', 7))}</g><g class="hop" style="animation-delay:-.55s">${man(238, 194, '#35c4c0', l('M-12-54L-28-76M12-54L28-76', '#8d5a3b', 7), '#8d5a3b')}</g>`,
  kart: () =>
    bg('#7cc7ee') +
    r(0, 110, 400, 130, '#4b4260') +
    r(0, 96, 400, 16, '#fff') +
    `<g class="dash">${seq(24, i => r(i * 30, 96, 15, 16, '#ff4a3d'))}</g>` +
    seq(7, i =>
      c(20 + i * 62, 78, 12, ['#ff9e7d', '#ffe08a', '#fff'][i % 3], 'bob', `animation-delay:${i * 0.2}s`),
    ) +
    `<g class="dash fast">${seq(12, i => r(i * 60, 170, 38, 5, '#fff8', 2))}</g>` +
    `<g class="kt">${at(200, 206, p('M-70-10h136q12 0 12-10l-30-8h-30l-14 8h-40l-8-18h-22z', '#ff4a3d') + r(-66, -44, 10, 30, '#1d1330', 3) + l('M-18-22L-14-50', '#2f6bff', 18) + l('M-10-46L18-36', '#2f6bff', 7) + l('M14-28l8-12', INK, 5) + c(-12, -70, 16, '#ffcf1a') + p('M-8-74h13v9H-8z', '#1d1330') + wheel(-48, -4, 15) + wheel(46, -4, 15), 1.2)}</g>` +
    seq(4, i =>
      l(
        `M${24 + i * 8} ${150 + i * 18}h${44 - i * 4}`,
        '#fff',
        4,
        'blink',
        `style="animation-delay:${i * 0.12}s"`,
      ),
    ),
  flowers: () =>
    bg('#ffb7c4') +
    r(0, 196, 400, 44, '#f08aa0') +
    `<g class="bloom">${[
      [150, 70, '#ff4a3d'],
      [200, 48, '#ffcf1a'],
      [250, 70, '#fff'],
      [174, 98, '#c04ad6'],
      [228, 100, '#ff7a59'],
    ]
      .map(
        ([x, y, f], i) =>
          l(`M${x} ${y}Q${200 + (x - 200) * 0.4} 130 200 170`, '#3f9a5f', 5) +
          `<g class="petal" style="animation-delay:${i * 0.35}s">${seq(6, k => `<ellipse cx="${x}" cy="${y - 15}" rx="9" ry="15" fill="${f}" transform="rotate(${k * 60} ${x} ${y})"/>`)}${c(x, y, 9, f === '#ffcf1a' ? '#ff8a3d' : '#ffd84a')}</g>`,
      )
      .join(
        '',
      )}${p('M146 128h108l-34 86h-40z', '#fff')}${p('M146 128h108l-54 40z', '#e9e4f5')}${r(176, 176, 48, 12, '#ff4a3d', 4)}${p('M200 182q-26-20-30 0t30 0q26-20 30 0t-30 0z', '#c92d22')}</g>`,
  parcel: () =>
    bg('#8fd3f5') +
    r(0, 196, 400, 44, '#5cb4e2') +
    r(282, 60, 86, 140, '#a8642f', 4) +
    r(294, 74, 62, 52, '#8a4b2a', 3) +
    c(294, 140, 5, '#ffcf1a') +
    `<g class="walk">${man(120, 200, '#ff4a3d', `<g class="bob">${r(6, -62, 52, 42, '#d9a05a', 4)}${r(6, -45, 52, 7, '#ffcf1a')}${p('M26-62h12v14l-6-5-6 5z', '#fff')}</g>` + l('M-8-50L10-38', '#f2b98d', 8))}${p('M104 110h28l12 5h-40z', '#ff4a3d')}</g>` +
    p('M325 26l5 12 12 5-12 5-5 12-5-12-12-5 12-5z', '#fff', 'blink'),
  barber: () =>
    bg('#ffe08a') +
    r(0, 200, 400, 40, '#e0b13c') +
    r(38, 40, 26, 130, '#fff', 13) +
    `<g class="pole">${seq(7, i => p(`M38 ${44 + i * 20}l26-12v9l-26 12z`, i % 2 ? '#ff4a3d' : '#2f6bff'))}</g>` +
    r(34, 32, 34, 12, '#9aa3bb', 5) +
    r(34, 168, 34, 12, '#9aa3bb', 5) +
    r(262, 30, 104, 130, '#fff', 52) +
    r(272, 40, 84, 110, '#cfeefd', 42) +
    p('M140 204q0-74 60-74t60 74z', '#35c4c0') +
    c(200, 96, 34, '#f2b98d') +
    p('M164 98c-6-50 78-50 72 0-6-20-22-26-38-24-18 2-28 8-34 24z', '#5a3522') +
    c(188, 98, 3, INK) +
    c(212, 98, 3, INK) +
    l('M190 112q10 7 20 0', INK, 3) +
    `<g class="snip"><g class="sn1">${l('M250 62L212 70', '#5b5f78', 6)}${`<circle cx="262" cy="56" r="9" fill="none" stroke="#ff4a3d" stroke-width="6"/>`}</g><g class="sn2">${l('M250 78L212 68', '#8a8da3', 6)}${`<circle cx="262" cy="84" r="9" fill="none" stroke="#ff4a3d" stroke-width="6"/>`}</g></g>` +
    seq(4, i => l(`M${186 + i * 12} 64l3 6`, '#5a3522', 3, 'dust', `style="animation-delay:${i * 0.15}s"`)),
  pet: () =>
    bg('#9fe0e8') +
    r(0, 196, 400, 44, '#5cc0cd') +
    p('M96 150h208l-14 56q-2 8-12 8H122q-10 0-12-8z', '#fff') +
    r(88, 142, 224, 14, '#e4e6ef', 7) +
    `<g class="bob">${p('M150 146c-4-46 14-60 50-60s54 14 50 60z', '#d9a05a')}${c(200, 84, 36, '#e3b06d')}<g class="ear">${p('M168 70c-22-4-30 24-20 44 12 0 20-16 24-34z', '#a8642f')}</g>${p('M232 70c22-4 30 24 20 44-12 0-20-16-24-34z', '#a8642f')}${c(188, 80, 4, INK)}${c(212, 80, 4, INK)}<ellipse cx="200" cy="94" rx="9" ry="6" fill="${INK}"/>${p('M194 102h12v8a6 6 0 0 1-12 0z', '#ff7f8f')}</g>` +
    seq(14, i =>
      c(
        112 + ((i * 47) % 178),
        128 + ((i * 19) % 22),
        8 + (i % 4) * 3,
        '#ffffffdd',
        'bub',
        `animation-delay:${(i % 7) * 0.33}s`,
      ),
    ) +
    l('M330 40h-60q-10 0-10 10', '#9aa3bb', 8) +
    seq(5, i => l(`M${246 + i * 7} 56l-6 16`, '#fff', 3, 'rain', `style="animation-delay:${i * 0.12}s"`)),
  quest: () =>
    bg('#3b2466') +
    r(0, 204, 400, 36, '#2a1849') +
    r(146, 34, 108, 172, '#ffe08a') +
    `<path class="blink" d="M146 206h108l50 34H96z" fill="#ffe08a66"/>` +
    `<g class="door">${r(146, 34, 108, 172, '#a8642f', 3)}${r(158, 48, 84, 58, '#8a4b2a', 3)}${r(158, 118, 84, 74, '#8a4b2a', 3)}${c(236, 124, 8, '#ffcf1a')}</g>` +
    `<g class="key">${`<circle cx="318" cy="112" r="17" fill="none" stroke="#ffcf1a" stroke-width="9"/>`}${l('M301 112H262M272 112v14M284 112v10', '#ffcf1a', 8)}</g>` +
    `<text x="60" y="130" font-size="60" font-weight="700" fill="#ff7fa8" class="bob">?</text>`,
};

// Panorama of the main screen. dark: a town without power
const city = dark => {
  const cols = dark
    ? ['#2c2350', '#342a5e', '#251c45', '#3b3069']
    : ['#ff9e7d', '#ffffff', '#ffe08a', '#f7b7c2'];
  const win = (x, y, i) =>
    r(
      x,
      y,
      12,
      16,
      dark ? (i % 23 === 5 ? '#ffd66b' : '#1a1236') : i % 4 === 1 ? '#ffd21f' : '#3b6f96',
      1.5,
      dark && i % 23 === 5 ? 'candle' : '',
    );
  const house = (x, w, h, k) =>
    r(x, 330 - h, w, h, cols[k]) +
    r(x, 330 - h, w * 0.28, h, '#0000000d') +
    seq(Math.floor((h - 30) / 30) * Math.floor((w - 14) / 24), i => {
      const n = Math.floor((w - 14) / 24);
      return win(x + 12 + (i % n) * 24, 346 - h + Math.floor(i / n) * 30, i + x);
    }) +
    (k % 2
      ? p(`M${x - 4} ${330 - h}l${w / 2 + 4}-26 ${w / 2 + 4} 26z`, dark ? '#1f173c' : '#e5583f')
      : r(x + w - 24, 312 - h, 12, 20, dark ? '#1f173c' : '#c96a50'));
  return (
    `<svg viewBox="0 0 1200 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true" class="scene city ${dark ? 'night' : ''}">` +
    r(0, 0, 1200, 460, dark ? '#120b28' : '#8fd3f5') +
    (dark
      ? c(880, 70, 34, '#f4efcf') +
        c(866, 62, 30, '#120b28') +
        seq(26, i =>
          c((i * 173) % 1200, (i * 59) % 150, 1.8, '#fff', 'blink', `animation-delay:${(i % 7) * 0.4}s`),
        )
      : c(880, 80, 42, '#fff3b0') +
        `<g class="cloud">${p('M150 96h120a22 22 0 0 0-10-42 34 34 0 0 0-62-8 26 26 0 0 0-48 50z', '#fff')}</g><g class="cloud b">${p('M640 60h100a18 18 0 0 0-8-34 28 28 0 0 0-52-6 22 22 0 0 0-40 40z', '#fff')}</g>`) +
    seq(16, i => r(i * 78 - 10, 210 - ((i * 47) % 70), 70, 200, dark ? '#1c1438' : '#6fbde6')) +
    house(20, 110, 170, 0) +
    house(150, 86, 120, 1) +
    house(256, 122, 214, 2) +
    house(398, 98, 140, 3) +
    house(516, 134, 186, 1) +
    house(670, 92, 236, 0) +
    house(782, 126, 150, 3) +
    house(928, 100, 200, 2) +
    house(1048, 130, 134, 1) +
    (dark
      ? ''
      : tree(140, 332) + tree(388, 332, 0.9) + tree(658, 332) + tree(916, 332, 0.9) + tree(1040, 332)) +
    r(0, 328, 1200, 12, dark ? '#2b2250' : '#e4e6ef') +
    r(0, 338, 1200, 56, dark ? '#1a1236' : '#3a3350') +
    seq(20, i => r(i * 64, 364, 34, 4, '#fff6', 2)) +
    `<g class="drv a">${at(0, 362, car('#ffcf1a', 1), 0.9)}</g><g class="drv b">${at(0, 390, scooter(), 0.85)}</g>` +
    r(0, 392, 1200, 8, dark ? '#2b2250' : '#d8b27a') +
    `<rect x="0" y="400" width="1200" height="60" fill="${dark ? '#16325a' : '#35a9c7'}"/>` +
    `<g class="wv1">${seq(18, i => l(`M${i * 76 - 60} ${418 + (i % 3) * 13}q10-6 20 0t20 0`, '#fff7', 3))}</g>` +
    `<g class="drv c"><g class="rock">${p('M-46 424h96q-8 20-22 20h-52q-14 0-22-20z', '#ff4a3d')}${l('M0 424V384', '#8a4b2a', 4)}${p('M4 386q30 16 28 34H4z', '#fff')}</g></g></svg>`
  );
};

// Dish pictures 100×100: 'kind:color1:color2'
const dish = a => {
  const [k, x = '#ff8a5c', y = '#7bc96f'] = String(a || 'plate').split(':');
  const roll = (cx, cy, s = 1) =>
    at(
      cx,
      cy,
      c(0, 0, 19, '#1f3b30') +
        c(0, 0, 16, '#fffaf0') +
        c(-4, -3, 6, x) +
        c(5, -2, 4, y) +
        c(1, 6, 4, '#ffe9ad'),
      s,
    );
  const D = {
    roll: () => r(8, 66, 84, 8, '#8a4b2a', 3) + roll(27, 50) + roll(66, 50) + roll(47, 32),
    set: () =>
      r(6, 70, 88, 8, '#8a4b2a', 3) +
      roll(22, 56, 0.8) +
      roll(50, 56, 0.8) +
      roll(78, 56, 0.8) +
      roll(36, 30, 0.8) +
      roll(64, 30, 0.8),
    bowl: () =>
      `<ellipse cx="50" cy="46" rx="42" ry="15" fill="#fff"/><ellipse cx="50" cy="47" rx="36" ry="11" fill="${x}"/>` +
      p('M8 46c0 26 16 38 42 38s42-12 42-38c-6 10-22 15-42 15S14 56 8 46z', '#2f6bff') +
      `<ellipse cx="46" cy="45" rx="10" ry="4" fill="${y}"/>` +
      c(66, 48, 3, '#4da250') +
      c(30, 50, 2.5, '#4da250'),
    pizza: () =>
      c(50, 50, 42, '#c98345') +
      c(50, 50, 36, '#ffd873') +
      [
        [38, 36],
        [62, 38],
        [66, 62],
        [44, 60],
        [28, 54],
        [52, 76],
      ]
        .map(([q, w]) => c(q, w, 6.5, x) + c(q + 7, w + 4, 2.5, y))
        .join('') +
      l('M50 9V91M9 50H91M21 21L79 79M79 21L21 79', '#b8632a88', 1.6),
    salad: () =>
      `<ellipse cx="50" cy="60" rx="42" ry="24" fill="#fff"/>` +
      seq(9, i => c(26 + ((i * 17) % 50), 44 + ((i * 11) % 20), 11, i % 3 ? x : '#6fae42')) +
      seq(5, i => r(30 + i * 9, 42 + (i % 2) * 12, 9, 7, y, 2)),
    cup: () =>
      p('M28 22h44l-6 66H34z', '#fff') +
      p('M30 36h40l-5 50H35z', x) +
      l('M56 24L66 6', '#ff4a3d', 4) +
      c(44, 46, 5, '#fff7') +
      c(56, 60, 4, '#fff7'),
    plate: () =>
      `<ellipse cx="50" cy="58" rx="44" ry="26" fill="#fff"/><ellipse cx="50" cy="58" rx="34" ry="18" fill="#eceef5"/>` +
      `<ellipse cx="40" cy="52" rx="20" ry="12" fill="${x}"/><ellipse cx="64" cy="60" rx="15" ry="9" fill="${y}"/>` +
      c(62, 56, 3, '#4da250'),
    vare: () =>
      `<ellipse cx="50" cy="60" rx="44" ry="25" fill="#fff"/>` +
      [
        [32, 52],
        [56, 48],
        [44, 64],
        [68, 62],
      ]
        .map(
          ([q, w]) =>
            p(`M${q - 14} ${w + 6}a14 13 0 0 1 28 0q-14 6-28 0z`, '#f7e3b5') +
            l(`M${q - 12} ${w + 6}q12 5 24 0`, '#d9b878', 2),
        )
        .join('') +
      c(50, 56, 4, '#c98242'),
    burger: () =>
      p('M16 44c0-22 14-30 34-30s34 8 34 30z', '#e8a04b') +
      l('M16 50q8 8 17 0t17 0 17 0 17 0', '#6cc04f', 6) +
      r(16, 58, 68, 10, x, 5) +
      p('M16 56h68l-14 9H30z', y) +
      r(16, 70, 68, 14, '#d9903f', 6) +
      c(40, 26, 2, '#fff') +
      c(56, 24, 2, '#fff') +
      c(48, 34, 2, '#fff'),
    skewer: () =>
      [30, 52, 74]
        .map(
          w =>
            l(`M6 ${w}H94`, '#9aa3bb', 3) +
            seq(4, k => r(20 + k * 16, w - 8, 13, 16, k === 2 ? '#e2412c' : '#a4502a', 4)),
        )
        .join(''),
    fries: () =>
      seq(7, i => r(26 + i * 7, 14 + ((i * 13) % 16), 6, 50, '#ffd24a', 1)) +
      p('M22 44h56l-6 44H28z', '#ff4a3d') +
      c(50, 66, 8, '#fff'),
    bread: () =>
      p('M12 52c0-30 76-30 76 0v26H12z', '#b5713a') + l('M30 38l8 12M48 34l8 14M66 38l6 12', '#e9b87a', 5),
    milk: () =>
      p('M30 32l10-18h20l10 18v56H30z', '#fff') +
      r(30, 48, 40, 22, '#2f6bff') +
      r(40, 10, 20, 7, '#2f6bff', 2),
    eggs: () =>
      [30, 50, 70].map(q => `<ellipse cx="${q}" cy="48" rx="11" ry="15" fill="#f3d3ac"/>`).join('') +
      p('M10 54h80l-6 24H16z', '#9aa3bb'),
    potato: () =>
      [
        [34, 44, '#c79a55'],
        [62, 40, '#d6ab66'],
        [48, 64, '#b98a45'],
        [74, 64, '#c79a55'],
      ]
        .map(
          ([q, w, f]) =>
            `<ellipse cx="${q}" cy="${w}" rx="18" ry="14" fill="${f}"/>` +
            c(q - 4, w - 3, 1.6, '#8a6227') +
            c(q + 6, w + 3, 1.6, '#8a6227'),
        )
        .join(''),
    water: () =>
      p('M34 24h32l6 16v44q0 4-4 4H32q-4 0-4-4V40z', '#8fd3f5') +
      r(40, 10, 20, 14, '#2f6bff', 2) +
      r(28, 50, 44, 18, '#fff'),
  };
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${(D[k] || D.plate)()}</svg>`;
};
const scene = (k, arg) =>
  k === 'city'
    ? city(arg)
    : `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class="scene s-${k}">${(S[k] || S.taxi)(arg)}</svg>`;

// Sound is synthesised in place, there are no files
let ac, node;
const sound = kind => {
  if (node) {
    node.stop();
    node = null;
    return false;
  }
  ac = ac || new (globalThis.AudioContext || globalThis.webkitAudioContext)();
  ac.resume();
  const len = ac.sampleRate * 4,
    buf = ac.createBuffer(1, len, ac.sampleRate),
    d = buf.getChannelData(0);
  let b = 0;
  for (let i = 0; i < len; i++) {
    b = (b + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    d[i] = kind === 'fire' ? b * 1.6 + (Math.random() > 0.9994 ? 0.7 * (Math.random() - 0.5) : 0) : b * 3.2;
  }
  node = ac.createBufferSource();
  node.buffer = buf;
  node.loop = true;
  const f = ac.createBiquadFilter();
  f.type = kind === 'fire' ? 'highpass' : 'lowpass';
  f.frequency.value = kind === 'fire' ? 300 : 700;
  const v = ac.createGain();
  v.gain.value = 0.35;
  if (kind !== 'fire') {
    const o = ac.createOscillator(),
      og = ac.createGain();
    o.frequency.value = 0.25;
    og.gain.value = 0.18;
    o.connect(og).connect(v.gain);
    o.start();
    node.onended = () => o.stop();
  }
  node.connect(f).connect(v).connect(ac.destination);
  node.start();
  return true;
};
const stop = () => {
  if (node) {
    node.stop();
    node = null;
  }
};
const ding = () => {
  if (!ac) return;
  [660, 880].forEach((h, i) => {
    const o = ac.createOscillator(),
      v = ac.createGain();
    o.frequency.value = h;
    v.gain.setValueAtTime(0.12, ac.currentTime + i * 0.14);
    v.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + i * 0.14 + 0.3);
    o.connect(v).connect(ac.destination);
    o.start(ac.currentTime + i * 0.14);
    o.stop(ac.currentTime + i * 0.14 + 0.32);
  });
};
const wake = () => {
  try {
    ac = ac || new (globalThis.AudioContext || globalThis.webkitAudioContext)();
    ac.resume();
  } catch {}
};

export { car, ding, dish, scene, scooter, sound, stop, wake };
