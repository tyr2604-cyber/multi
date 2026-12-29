/* Live page: four real apps in frames, one database in the service worker of the demo. */
const $$ = selector => [...document.querySelectorAll(selector)];
const frames = $$('.fr');
const tabs = $$('[data-tab]');
const small = matchMedia('(max-width: 1360px)');
const DEMO = new URL(frames[0].querySelector('iframe').dataset.src, location.href).href;

localStorage.setItem('tk-lang', JSON.stringify(document.body.dataset.lang));

const open = index => {
  frames.forEach((frame, i) => frame.classList.toggle('on', i === index));
  tabs.forEach((tab, i) => tab.setAttribute('aria-selected', i === index));
  tabs[index].classList.remove('news');
};

// The first app starts the local server, the others join it
const load = async () => {
  const [first, ...rest] = frames.map(frame => frame.querySelector('iframe'));
  const start = iframe =>
    new Promise(done => {
      iframe.addEventListener('load', done, { once: true });
      iframe.src = iframe.dataset.src;
    });
  await start(first);
  rest.forEach(start);
};

// On a phone only one app is visible: a dot shows where something has happened
const watch = () => {
  frames.forEach((frame, i) => {
    const app = frame.querySelector('iframe').contentDocument?.getElementById('app');
    if (!app || frame.watched === app) return;
    frame.watched = app;
    let last = '';
    new MutationObserver(() => {
      const badge = app.querySelector('.tabs .dot, .wtabs .dot')?.textContent || '';
      if (small.matches && badge && badge !== last && !frame.classList.contains('on'))
        tabs[i].classList.add('news');
      last = badge;
    }).observe(app, { subtree: true, childList: true, characterData: true });
  });
};

tabs.forEach((tab, i) => tab.addEventListener('click', () => open(i)));
document.getElementById('reset').addEventListener('click', async () => {
  const registration = await navigator.serviceWorker?.getRegistration(DEMO);
  Object.keys(localStorage)
    .filter(key => key.startsWith('tk-') && key !== 'tk-lang')
    .forEach(key => localStorage.removeItem(key));
  if (registration?.active) {
    const { port1, port2 } = new MessageChannel();
    const answered = new Promise(done => (port1.onmessage = done));
    registration.active.postMessage('reset', [port2]);
    await answered;
  }
  location.reload();
});

open(0);
load();
setInterval(watch, 2000);
