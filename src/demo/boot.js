/* Opens an app of the demo: signs the role in, waits for the local server and only then loads the app. */
import { STAFF, VISITOR } from './staff.js';

const role = document.querySelector('meta[name="tk-role"]').content;
const { bundle } = document.currentScript.dataset;

const say = text => {
  document.getElementById('app').innerHTML = `<p style="padding:40px 24px;text-align:center">${text}</p>`;
};

const controlled = () =>
  navigator.serviceWorker.controller
    ? Promise.resolve()
    : new Promise(done => navigator.serviceWorker.addEventListener('controllerchange', done, { once: true }));

// Inside a drawn phone a desktop scrollbar would give the picture away
if (window !== window.parent) document.documentElement.style.scrollbarWidth = 'none';

const boot = async () => {
  if (!('serviceWorker' in navigator)) {
    say('The demo keeps its server in your browser. Please open it in a normal, non-private window.');
    return;
  }
  if (STAFF[role]) localStorage.setItem('tk-ses-' + role, JSON.stringify(STAFF[role]));
  else if (!localStorage.getItem('tk-me')) localStorage.setItem('tk-me', JSON.stringify(VISITOR));
  await navigator.serviceWorker.register('sw.js');
  await controlled();
  const script = document.createElement('script');
  script.src = bundle;
  document.body.append(script);
};

boot().catch(() => say('The demo could not start. Reload the page, please.'));
