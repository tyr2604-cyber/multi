/* Small vector vehicles: map markers, the logo and the taxi list. */
const r = (x, y, w, h, f, rx = 0, c = '', s = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"${c && ` class="${c}"`}${s && ` style="${s}"`}/>`;
const c = (x, y, q, f, k = '', s = '') =>
  `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"${k && ` class="${k}"`}${s && ` style="${s}"`}/>`;
const p = (d, f, k = '', extra = '') => `<path d="${d}" fill="${f}"${k && ` class="${k}"`} ${extra}/>`;
const l = (d, s, w, k = '', extra = '') =>
  `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${k && ` class="${k}"`} ${extra}/>`;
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

export { car, scooter };
