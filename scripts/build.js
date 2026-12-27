/* Builds dist/: two client bundles, seven installable pages, the service worker and the Pages worker. */
import { createHash, randomInt } from 'node:crypto';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { apps } from '../src/apps.js';

const SITE = process.env.SITE_URL || 'https://multi-misto.pages.dev';
const out = 'dist';
const sha = text => createHash('sha256').update(text).digest('hex');

// The owner types this code once to create the administrator. Only its hash reaches the worker.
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

function page(app) {
  const { path, key, short, title, bar = '#ffffff', bundle = 'work' } = app;
  const social = path
    ? '<meta name="robots" content="noindex">'
    : `<meta property="og:title" content="${title}">
<meta property="og:description" content="Їжа, таксі, послуги та відпочинок у вашому місті">
<meta property="og:image" content="${SITE}/icons/client-512.png">`;
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<base href="/">
<title>${title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="${bar}">
<meta name="description" content="${path ? title : 'Їжа, таксі, послуги та відпочинок у вашому місті'}">
<meta name="tk-role" content="${path}">
<link rel="manifest" href="manifest-${key}.webmanifest">
<link rel="icon" href="icons/${key}-192.png">
<link rel="apple-touch-icon" href="icons/${key}-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="${short}">
${social}
<link rel="stylesheet" href="app.css">
</head>
<body>
<div id="app"></div>
<script src="${bundle}.js"></script>
</body>
</html>
`;
}

function manifest({ path, key, short, title, color, bar = '#ffffff' }) {
  const scope = path ? `/${path}/` : '/';
  const icon = (name, size, purpose) => ({
    src: `/icons/${key}-${name}.png`,
    sizes: `${size}x${size}`,
    type: 'image/png',
    ...(purpose && { purpose }),
  });
  return {
    name: title,
    short_name: short,
    lang: 'uk',
    id: scope,
    start_url: scope,
    scope,
    display: 'standalone',
    background_color: color,
    theme_color: bar,
    icons: [icon('192', 192), icon('512', 512), icon('mask', 512, 'maskable')],
    ...(!path && {
      shortcuts: [
        { name: 'Таксі', url: '/#taxi' },
        { name: 'Їжа', url: '/#food' },
        { name: 'Немає світла', url: '/#light' },
      ],
    }),
  };
}

await rm(out, { recursive: true, force: true });
await mkdir(out);
await cp('public', out, { recursive: true });

const shared = { bundle: true, minify: true, target: ['es2022', 'safari16'], logLevel: 'warning' };
await build({
  ...shared,
  entryPoints: {
    customer: 'src/client/customer.js',
    work: 'src/client/work.js',
    app: 'src/styles/index.css',
  },
  outdir: out,
  external: ['/fonts/*'],
});
await build({
  ...shared,
  minify: false,
  format: 'esm',
  entryPoints: ['src/server/index.js'],
  outfile: `${out}/_worker.js`,
  define: { __SETUP_HASH__: JSON.stringify(sha((await setupCode()).toUpperCase())) },
});

for (const app of apps) {
  const dir = app.path ? `${out}/${app.path}` : out;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, page(app));
  await writeFile(`${out}/manifest-${app.key}.webmanifest`, JSON.stringify(manifest(app), null, 2));
}

const fonts = (await readdir(`${out}/fonts`)).map(f => `/fonts/${f}`);
const shell = [
  '/customer.js',
  '/work.js',
  '/app.css',
  '/vendor/leaflet.js',
  '/vendor/leaflet.css',
  '/img/gut-hero.webp',
  '/img/town.webp',
  '/img/night.webp',
  ...apps.filter(a => a.path).map(a => `/${a.path}/`),
  ...fonts,
];
const version = sha(
  (
    await Promise.all(['customer.js', 'work.js', 'app.css', 'index.html'].map(f => readFile(`${out}/${f}`)))
  ).join(''),
).slice(0, 8);
await build({
  ...shared,
  bundle: false,
  entryPoints: ['src/sw.js'],
  outfile: `${out}/sw.js`,
  define: { __BUILD__: JSON.stringify(version), __SHELL__: JSON.stringify(shell) },
});
console.log(`Built ${out}/ version ${version}`);
