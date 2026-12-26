import { Store } from './store.js';
import * as UI from './ui.js';

const start = () => {
  Store.ready.then(UI.draw);
  UI.render();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
  // End-to-end tests read the state directly; production pages expose nothing
  if (['localhost', '127.0.0.1'].includes(location.hostname)) Object.assign(globalThis, { Store, UI });
};

export { start };
