import { markup } from '../core/markup.js';
import { canInstall } from '../core/install.js';
import { F, S, acts, esc, open, toast, views } from '../core/ui.js';
import { favs, installHow, shell } from './shell.js';
import { addrBox, who } from './cart.js';
import { Store } from '../core/store.js';
import { LANG, LANGS, nextLang } from '../core/i18n.js';

// Profile
views.profile = () =>
  shell(
    'profile',
    markup`
      <div class="wrap">
        <div class="cols">
          <div class="stack-v">
            <h1>Profile</h1>
            <div class="box">${who()}${addrBox('My address')}
              <p class="sm mute">Saved on this phone and filled into your orders. No registration needed.</p>
              <a class="more" href="privacy/">How we store data</a>
            </div>
          </div>
          <div class="stack-v">
            ${
              !S.standalone
                ? markup`
              <div class="box">
                <h3>Add to home screen</h3>
                ${canInstall() ? '<button class="btn hot" data-a="inst">Install</button>' : `<p class="mute">${installHow()}</p>`}
              </div>
            `
                : ''
            }
            <div class="box">
              <h3>Favourites</h3>
              ${
                [...favs]
                  .map(Store.partner)
                  .filter(Boolean)
                  .map(
                    p =>
                      markup`
                <button class="opt" data-a="go" data-v="p-${esc(p.id)}">
                  <span class="grow">
                    <b>${esc(p.name)}</b>
                    <br>
                    <span class="sm mute">${esc(p.tag)}</span>
                  </span>
                </button>
              `,
                  )
                  .join('') ||
                '<p class="mute">Tap the heart on a card to save the place and its phone number.</p>'
              }
            </div>
            <div class="box">
              <h3>Your data</h3>
              <p class="sm mute">Removes your name, phone and address from this phone and from finished orders on the server.</p>
              <button class="btn lite" data-a="forget">Delete my data</button>
            </div>
            <button class="btn lite" data-a="lang">
              <span>Language</span>: ${LANGS[LANG]}
            </button>
          </div>
        </div>
      </div>
    `,
  );
acts.lang = nextLang;
acts.forget = () =>
  open(
    () => markup`
      <h2>Delete my data?</h2>
      <p>Orders in progress stay until they are finished.</p>
      <button class="btn hot" data-a="forget2">Yes, delete</button>
      <button class="btn lite" data-a="shut">No</button>
    `,
  );
acts.forget2 = async () => {
  await Store.post('forget', {});
  ['me', 'favs', 'cart'].forEach(key => Store.ls.remove(key));
  Object.assign(F, { name: '', phone: '', addr: '', to: null });
  favs.clear();
  S.sheet = null;
  toast('Your data is deleted');
};
