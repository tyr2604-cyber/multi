/* The showcase page: one HTML file per language with styles inside, so the first screen needs one request. */
import { markup } from '../src/client/core/markup.js';
import { phones } from './phones.js';

const REPO = 'https://github.com/tyr2604-cyber/multi';
const SITE = 'https://tyr2604-cyber.github.io/multi/';

// Both pages share one head; the live page has its own address and no film to wait for
const head = (c, css, root, { title = c.title, section = '', extra = '' } = {}) => `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${c.about}">
<meta name="theme-color" content="#ffffff">
<link rel="canonical" href="${SITE}${section}${c.path}">
<link rel="alternate" hreflang="en" href="${SITE}${section}">
<link rel="alternate" hreflang="de" href="${SITE}${section}de/">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${c.about}">
<meta property="og:image" content="${SITE}img/share.jpg">
<meta property="og:url" content="${SITE}${section}${c.path}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}img/icon.svg" type="image/svg+xml">
<link rel="preload" href="${root}fonts/unbounded.woff2" as="font" type="font/woff2" crossorigin>${extra}
<style>${css.replaceAll('%ROOT%', root)}</style>
</head>`;

const logo =
  '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#ffc81f"/><path d="M9 29V12l11 10 11-10v17" fill="none" stroke="#14213a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>';

const film = (c, root) => markup`
  <div class="film">
    <video id="film" width="720" height="1280" muted playsinline loop preload="none" poster="${root}media/poster.webp" aria-label="${c.hero.film}" data-src="${root}media/multi-film">
      <track kind="captions" srclang="en" label="English" src="${root}media/multi-film.vtt">
    </video>
    <div class="fc">
      <button type="button" id="toggle" aria-label="${c.hero.pause}" data-play="${c.hero.play}" data-pause="${c.hero.pause}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-pause" d="M8 5v14M16 5v14"/><path class="i-play" d="M8 5l11 7-11 7z"/></svg>
      </button>
      <button type="button" id="sound" data-on="${c.hero.mute}" data-off="${c.hero.sound}">${c.hero.sound}</button>
    </div>
  </div>
`;

const hero = (c, root) => markup`
  <section class="hero wrap">
    <div class="words">
      <h1>${c.hero.title}</h1>
      <p class="lead">${c.hero.text}</p>
      <p class="acts"><a class="cta" href="${root}live/${c.path}">${c.hero.demo}</a><a class="ghost" href="${REPO}">${c.hero.code}</a></p>
      <p class="note">${c.hero.note}</p>
    </div>
    ${film(c, root)}
  </section>
`;

const story = c => markup`
  <section class="story" id="story" data-step="0">
    <div class="wrap">
      <h2>${c.story.title}</h2>
      <p class="lead">${c.story.text}</p>
    </div>
    <div class="brief wrap">
      <div class="say" aria-live="off">
        ${c.story.steps.map(([time, title, text], i) => `<div class="cap" data-on="${i}"><time>${time}</time><h3>${title}</h3><p>${text}</p></div>`).join('')}
      </div>
      <div class="ctl">
        <button type="button" id="play" data-play="${c.story.play}" data-pause="${c.story.pause}">${c.story.pause}</button>
        <ol>${c.story.steps.map(([time, title], i) => `<li><button type="button" data-go="${i}" aria-label="${time}, ${title}"><i></i><span>${time}</span></button></li>`).join('')}</ol>
      </div>
    </div>
    <div class="stage">${phones(c)}<div class="fly" aria-hidden="true"><i></i><i></i><i></i></div></div>
  </section>
`;

const why = c => markup`
  <section class="why wrap">
    <h2>${c.why.title}</h2>
    <div class="cols">
      <div>${c.why.paragraphs.map(p => `<p>${p}</p>`).join('')}<p class="honest">${c.why.honest}</p></div>
      <div>
        <h3>${c.why.goalTitle}</h3>
        <ul class="goals">${c.why.goals.map(([goal, measure]) => `<li><b>${goal}</b><span>${measure}</span></li>`).join('')}</ul>
      </div>
    </div>
  </section>
`;

const people = (c, root) => markup`
  <section class="people" id="people">
    <div class="wrap"><h2>${c.people.title}</h2><p class="lead">${c.people.text}</p></div>
    <div class="row4">
      ${c.people.cards
        .map(
          ([img, title, text]) => markup`
        <article>
          <div class="shot"><img src="${root}img/${img}.webp" srcset="${root}img/${img}-s.webp 380w, ${root}img/${img}.webp 760w" sizes="(max-width: 700px) 76vw, 25vw" width="760" height="1140" alt="" loading="lazy" decoding="async"></div>
          <h3>${title}</h3>
          <p>${text}</p>
        </article>
      `,
        )
        .join('')}
    </div>
  </section>
`;

const build = (c, root) => markup`
  <section class="build wrap" id="build">
    <h2>${c.build.title}</h2>
    <p class="lead">${c.build.text}</p>
    <dl class="rows">${c.build.rows.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl>
    <ul class="facts">${c.build.facts.map(([n, t]) => `<li><b>${n}</b> ${t}</li>`).join('')}</ul>
    <p class="stack">${c.build.stack}</p>
    <p class="acts"><a class="cta" href="${root}live/${c.path}">${c.build.links.live}</a><a class="ghost" href="${REPO}">${c.build.links.code}</a><a class="ghost" href="${REPO}/blob/main/docs/architecture.md">${c.build.links.docs}</a></p>
  </section>
`;

const page = (c, { css, js, root }) => {
  const other = c.lang === 'de' ? '../' : 'de/';
  const poster = `\n<link rel="preload" href="${root}media/poster.webp" as="image" fetchpriority="high">`;
  return `${head(c, css, root, { extra: poster })}
<body>
<a class="skip" href="#main">${c.skip}</a>
${markup`
  <header class="top wrap">
    <a class="logo" href="./">${logo}<span>MULTI</span></a>
    <nav>
      <a class="opt" href="#story">${c.nav.story}</a><a class="opt" href="#people">${c.nav.people}</a><a class="opt" href="#build">${c.nav.build}</a>
      <a href="${other}" lang="${c.lang === 'de' ? 'en' : 'de'}">${c.nav.other}</a>
      <a class="pill" href="${root}live/${c.path}">${c.nav.demo}</a>
    </nav>
  </header>
  <main id="main">${hero(c, root)}${story(c)}${why(c)}${people(c, root)}${build(c, root)}</main>
  <footer class="foot"><div class="wrap">
    <p>${c.foot.by} <a href="https://github.com/tyr2604-cyber" rel="author">tyr2604-cyber</a></p>
    <p>${c.foot.media}</p>
    <p><a href="${root}demo/privacy/${c.lang === 'de' ? '#de' : ''}">${c.foot.privacy}</a></p>
  </div></footer>
`.replaceAll('%ROOT%', root)}
<script type="module">${js}</script>
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"*/live/*"},"eagerness":"moderate"}]}</script>
</body>
</html>
`;
};

const FRAMES = ['', 'restaurant/', 'courier/', 'driver/'];

const live = (c, { css, js, root }) => `${head(c, css, root, { title: c.live.title, section: 'live/' })}
<body data-lang="${c.lang}">
${markup`
  <header class="top wrap">
    <a class="logo" href="${root}${c.path}">${logo}<span>MULTI</span></a>
    <nav><a href="${root}${c.path}">${c.live.back}</a><button type="button" class="pill" id="reset">${c.live.reset}</button></nav>
  </header>
  <main id="main">
    <h1 class="sr">${c.live.title}</h1>
    <p class="hint wrap">${c.live.text}</p>
    <div class="tabs wrap" role="tablist">${c.live.tabs.map((t, i) => `<button type="button" role="tab" id="t${i}" aria-controls="p${i}" aria-selected="${!i}" data-tab="${i}">${t}<i></i></button>`).join('')}</div>
    <div class="four">${FRAMES.map((src, i) => `<div class="fr" role="tabpanel" id="p${i}" aria-labelledby="t${i}"><h2>${c.live.tabs[i]}</h2><div class="dev"><iframe title="${c.live.tabs[i]}" data-src="${root}demo/${src}" allow="geolocation"></iframe></div></div>`).join('')}</div>
    <p class="hint wrap">${c.live.more} ${c.live.others.map(([href, t]) => `<a href="${root}demo/${href}">${t}</a>`).join(', ')}</p>
  </main>
`}
<script type="module">${js}</script>
</body>
</html>
`;

export { live, page };
