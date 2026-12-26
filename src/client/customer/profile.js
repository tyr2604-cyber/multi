import { markup } from '../core/markup.js';
import { canInstall } from '../core/install.js';
import { S, acts, esc, views } from '../core/ui.js';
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
            <h1>Профиль</h1>
            <div class="box">${who()}${addrBox('Мой адрес')}
              <p class="sm mute">Сохраняется на этом телефоне и подставляется в заказы. Регистрация не нужна.</p>
              <a class="more" href="/privacy/">Как мы храним данные</a>
            </div>
          </div>
          <div class="stack-v">
            ${
              !S.standalone
                ? markup`
              <div class="box">
                <h3>Добавить на экран телефона</h3>
                ${canInstall() ? '<button class="btn hot" data-a="inst">Установить</button>' : `<p class="mute">${installHow()}</p>`}
              </div>
            `
                : ''
            }
            <div class="box">
              <h3>Избранное</h3>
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
                '<p class="mute">Нажмите сердечко на карточке, чтобы сохранить место и его телефон.</p>'
              }
            </div>
            <button class="btn lite" data-a="lang">
              <span>Язык</span>: ${LANGS[LANG]}
            </button>
          </div>
        </div>
      </div>
    `,
  );
acts.lang = () => {
  nextLang();
};
