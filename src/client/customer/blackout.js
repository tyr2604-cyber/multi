import { markup } from '../core/markup.js';
import { esc, ico, money, phoneOr, views } from '../core/ui.js';
import { favs, live, shell } from './shell.js';
import { Store } from '../core/store.js';
import * as SC from '../core/scenes.js';

// Power cut: only saved data, works without a network
views.light = () => {
  const all = live(['food', 'shop'])
      .filter(p => !p.demo || Store.conf().demo)
      .filter(p => (p.light || []).length || p.phone),
    fav = all.filter(p => favs.has(p.id)),
    l = fav.length ? fav : all;
  return shell(
    'light',
    markup`
      <div class="offl">
        <section class="hero dark">
          <div class="wrap">
            <h1>Нет света? Еда есть</h1>
            <p style="max-width:34em;margin-top:8px">Номера и простое меню сохранены в телефоне. Позвоните, и заказ примут голосом.</p>
          </div>
          <div class="pic">${SC.scene('city', 1)}</div>
        </section>
        <div class="wrap" style="padding-bottom:40px">
          <p style="padding:18px 0">
            ${fav.length ? 'Показываем ваши избранные места.' : 'Отметьте сердечком свои места, и здесь останутся только они.'}
          </p>
          <div class="cards">
            ${l
              .map(
                p => markup`
              <div class="box" data-k="${esc(p.id)}">
                <div>
                  <h3>${esc(p.name)}</h3>
                  <p class="mute sm">${esc(p.about)}</p>
                </div>${phoneOr(p)}${
                  p.phone
                    ? markup`
                  <a class="btn hot" href="tel:${esc(p.phone.replace(/[^+\d]/g, ''))}">${ico('phone')}
                    <span>Позвонить и заказать</span>
                  </a>
                `
                    : ''
                }
                <div class="stack-v" style="gap:10px">
                  ${(p.light || []).map(([n, c]) => `<div class="line"><span>${esc(n)}</span><b>${money(c)}</b></div>`).join('')}
                </div>
              </div>
            `,
              )
              .join('')}
          </div>
        </div>
      </div>
    `,
  );
};
