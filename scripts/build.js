/*
 * Builds one of two targets:
 *   dist/       the live app for Cloudflare Pages (npm run build)
 *   docs/demo/  the same app with its server inside the browser, for GitHub Pages (npm run build:demo)
 */
import { createHash, randomInt } from 'node:crypto';
import { copyFile, cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { apps } from '../src/apps.js';

const DEMO = process.argv.includes('--demo');
const OUT = DEMO ? 'docs/demo' : 'dist';
const BASE = DEMO ? '/multi/demo/' : '/';
const SITE = process.env.SITE_URL || 'https://multi-misto.pages.dev';
const ABOUT = 'Food, taxis, repairs and leisure in your town. No registration.';
const SHARED = { bundle: true, minify: true, target: ['es2022', 'safari16'], logLevel: 'warning' };

const sha = text => createHash('sha256').update(text).digest('hex');

// The owner types this code once to create the administrator. Only its hash reaches the worker
async function setupCode() {
  if (process.env.SETUP_CODE) return process.env.SETUP_CODE;
  try {
    return (await readFile('.setup-code', 'utf8')).trim();
  } catch {
    const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
    const part = () => Array.from({ length: 4 }, () => alphabet[randomInt(alphabet.length)]).join('');
    const code = [part(), part(), part()].join('-');
    await writeFile('.setup-code', code, { mode: 0o600 });
    return code;
  }
}

const script = bundle =>
  DEMO
    ? `<script src="boot.js" data-bundle="${bundle}.js"></script>`
    : `<script src="${bundle}.js"></script>`;

const social = ({ path, title }) =>
  path || DEMO
    ? '<meta name="robots" content="noindex">'
    : `<meta property="og:title" content="${title}">
<meta property="og:description" content="${ABOUT}">
<meta property="og:image" content="${SITE}/icons/client-512.png">`;

const page = app => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<base href="${BASE}">
<title>${app.title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="${app.bar || '#ffffff'}">
<meta name="description" content="${app.path ? app.title : ABOUT}">
<meta name="tk-role" content="${app.path}">
<link rel="manifest" href="manifest-${app.key}.webmanifest">
<link rel="icon" href="icons/${app.key}-192.png">
<link rel="apple-touch-icon" href="icons/${app.key}-180.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="${app.short}">
${social(app)}
<link rel="stylesheet" href="app.css">
</head>
<body>
<div id="app"></div>
${script(app.bundle || 'work')}
</body>
</html>
`;

function manifest({ path, key, short, title, color, bar = '#ffffff' }) {
  const scope = path ? `${BASE}${path}/` : BASE;
  const icon = (name, size, purpose) => ({
    src: `${BASE}icons/${key}-${name}.png`,
    sizes: `${size}x${size}`,
    type: 'image/png',
    ...(purpose && { purpose }),
  });
  const shortcut = (name, hash) => ({ name, url: `${BASE}#${hash}` });
  return {
    name: title,
    short_name: short,
    lang: 'en',
    id: scope,
    start_url: scope,
    scope,
    display: 'standalone',
    background_color: color,
    theme_color: bar,
    icons: [icon('192', 192), icon('512', 512), icon('mask', 512, 'maskable')],
    ...(!path && {
      shortcuts: [shortcut('Taxi', 'taxi'), shortcut('Food', 'food'), shortcut('Saved offline', 'light')],
    }),
  };
}

async function clients() {
  await build({
    ...SHARED,
    entryPoints: {
      customer: 'src/client/customer.js',
      work: 'src/client/work.js',
      app: 'src/styles/index.css',
      ...(DEMO && { boot: 'src/demo/boot.js' }),
    },
    outdir: OUT,
    external: ['/fonts/*', 'fonts/*'],
  });
}

async function pages() {
  for (const app of apps) {
    const dir = app.path ? `${OUT}/${app.path}` : OUT;
    await mkdir(dir, { recursive: true });
    await writeFile(`${dir}/index.html`, page(app));
    await writeFile(`${OUT}/manifest-${app.key}.webmanifest`, JSON.stringify(manifest(app), null, 2));
  }
}

async function serviceWorker(setupHash) {
  const parts = ['customer.js', 'work.js', 'app.css', 'index.html'];
  const contents = await Promise.all(parts.map(file => readFile(`${OUT}/${file}`, 'utf8')));
  const sources = DEMO ? [await readFile('src/demo/seed.js', 'utf8')] : [];
  const version = sha([...contents, ...sources].join('')).slice(0, 8);
  const shell = [
    ...parts.slice(0, 3),
    ...(DEMO ? ['boot.js', 'sql-wasm.wasm'] : []),
    ...['town', 'night'].map(name => `img/${name}.webp`),
    ...apps.filter(app => app.path).map(app => `${app.path}/`),
    ...(await readdir(`${OUT}/fonts`))
      .filter(name => !name.includes('cyrillic'))
      .map(name => `fonts/${name}`),
  ];
  await build({
    ...SHARED,
    entryPoints: [DEMO ? 'src/demo/sw.js' : 'src/sw/app.js'],
    outfile: `${OUT}/sw.js`,
    external: ['fs', 'path', 'crypto'],
    define: {
      __BUILD__: JSON.stringify(version),
      __SHELL__: JSON.stringify(shell),
      __SETUP_HASH__: JSON.stringify(setupHash),
    },
  });
  return version;
}

const worker = setupHash =>
  build({
    ...SHARED,
    minify: false,
    format: 'esm',
    entryPoints: ['src/server/index.js'],
    outfile: `${OUT}/_worker.js`,
    define: { __SETUP_HASH__: JSON.stringify(setupHash) },
  });

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
await cp('public', OUT, { recursive: true });
await clients();
await pages();
if (DEMO) {
  await copyFile('node_modules/sql.js/dist/sql-wasm-browser.wasm', `${OUT}/sql-wasm.wasm`).catch(() =>
    copyFile('node_modules/sql.js/dist/sql-wasm.wasm', `${OUT}/sql-wasm.wasm`),
  );
  await Promise.all(['_headers', '_routes.json'].map(file => rm(`${OUT}/${file}`)));
  console.log(`Built ${OUT}/ version ${await serviceWorker('')}`);
} else {
  const setupHash = sha((await setupCode()).toUpperCase());
  await worker(setupHash);
  console.log(`Built ${OUT}/ version ${await serviceWorker(setupHash)}`);
}
