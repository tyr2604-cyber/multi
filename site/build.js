/* Builds the showcase page into docs/, next to the demo. */
import { gzipSync } from 'node:zlib';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { transform } from 'esbuild';
import { de, en } from './content.js';
import { live, page } from './page.js';

const OUT = 'docs';
const minify = async (file, loader) =>
  (
    await transform(await readFile(`site/${file}`, 'utf8'), {
      loader,
      minify: true,
      target: ['es2022', 'safari16'],
    })
  ).code.trim();

// Figures on the page are counted, not typed
const count = async () => {
  const files = (await readdir('test')).filter(name => name.endsWith('.test.js'));
  const sources = await Promise.all(files.map(name => readFile(`test/${name}`, 'utf8')));
  const tests = sources.join('\n').match(/^\s*it\(/gm).length;
  const kb = Math.round(gzipSync(await readFile('docs/demo/customer.js')).length / 1024);
  return html => html.replaceAll('%TESTS%', tests).replaceAll('%KB%', kb);
};

const save = async (path, html) => {
  await mkdir(`${OUT}/${path}`, { recursive: true });
  await writeFile(`${OUT}/${path}index.html`, html);
};

const [css, main, liveScript, fill] = await Promise.all([
  minify('style.css', 'css'),
  minify('main.js', 'js'),
  minify('live.js', 'js'),
  count(),
]);
await Promise.all(
  ['img', 'fonts', 'media'].map(dir => rm(`${OUT}/${dir}`, { recursive: true, force: true })),
);
await cp('site/static', OUT, { recursive: true });
for (const c of [en, de]) {
  await save(c.path, fill(page(c, { css, js: main, root: c.path ? '../' : '' })));
  await save(`live/${c.path}`, live(c, { css, js: liveScript, root: c.path ? '../../' : '../' }));
}
console.log(`Built ${OUT}/ in ${[en, de].map(c => c.lang).join(' and ')}`);
