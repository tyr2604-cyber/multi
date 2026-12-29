/* Keeps the demo database between visits. A new build starts from a clean town. */
const NAME = 'multi-demo';
const KEY = 'db-' + __BUILD__;
const PAUSE = 400;

const open = () =>
  new Promise((ok, no) => {
    const request = indexedDB.open(NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('files');
    request.onsuccess = () => ok(request.result);
    request.onerror = () => no(request.error);
  });

const transact = async (mode, action) => {
  const db = await open();
  try {
    return await new Promise((ok, no) => {
      const request = action(db.transaction('files', mode).objectStore('files'));
      request.onsuccess = () => ok(request.result);
      request.onerror = () => no(request.error);
    });
  } finally {
    db.close();
  }
};

const load = () => transact('readonly', files => files.get(KEY)).catch(() => undefined);
const clear = () => transact('readwrite', files => files.clear()).catch(() => {});

let timer;
const saveSoon = read => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    transact('readwrite', files => files.put(read(), KEY)).catch(() => {});
  }, PAUSE);
};

export { clear, load, saveSoon };
