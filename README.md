# MULTI

**One app for a whole small town: food, taxis and local services.**

[Website and film](https://tyr2604-cyber.github.io/multi/) · [Deutsch](https://tyr2604-cyber.github.io/multi/de/) · [Try four phones live](https://tyr2604-cyber.github.io/multi/live/) · [Architecture](docs/architecture.md)

[![MULTI: your town in one app](docs/img/share.jpg)](https://tyr2604-cyber.github.io/multi/)

## Why

In a town of twenty thousand people everything is there, but nothing is in one place. Dinner is ordered in one chat, a taxi by phone, and the plumber's number is passed on by neighbours. Whoever moved in last month sees none of it. Large platforms rarely come to towns this size, and a single café cannot pay for an app of its own. Together they can share one.

- **Residents and newcomers** see menus, fares and prices before the first tap, in German or English, without an account.
- **Businesses** get a kitchen board, a stop list, table bookings and settlements.
- **Couriers and drivers** see pay, distance and route before they accept.

## Try it

Open [the live page](https://tyr2604-cyber.github.io/multi/live/): four real apps side by side, one shared database. Order as Alex, accept it in the kitchen, take it as the courier.

There is no server behind that page. The Cloudflare worker from this repository runs inside your service worker, with SQLite in WebAssembly in place of D1. Nothing you type leaves your browser, except map tiles and address searches, which come from OpenStreetMap.

## Seven apps, one code base

| App                  | Path           | What it does                                                       |
| -------------------- | -------------- | ------------------------------------------------------------------ |
| Customer             | `/`            | search, price comparison, cart, table booking, taxi, live tracking |
| Restaurant and shop  | `/restaurant/` | kitchen board, menu, stop list, tables, money                      |
| Courier              | `/courier/`    | offers nearby, one button per step, earnings                       |
| Driver               | `/driver/`     | rides with fare and route, navigation                              |
| Taxi company         | `/taxi/`       | fleet, rates, rides                                                |
| Services and leisure | `/partner/`    | requests, price list                                               |
| Administrator        | `/admin/`      | approvals, live map, commission, settings                          |

Nobody works before the administrator approves their application.

## Engineering notes

- **One production dependency.** Templates render to strings and a small DOM diff applies the differences, so animations and typing survive updates. Leaflet loads only when a map is on screen.
- **Live updates on a free plan.** Long polling watches a single version row. Moving cars do not bump it, so one courier does not wake every phone in town.
- **The server owns the rules.** Prices, commissions and status changes live in [`src/shared/rules.js`](src/shared/rules.js), used by both sides. A price sent by a phone is ignored.
- **Conflicts are expected.** Orders are saved with compare-and-set; table reservations rely on a primary key, so one table is never sold twice.
- **Privacy by design.** Couriers see contacts only after taking an order, pushes carry no content, customers can erase themselves, and finished orders lose names after 90 days.
- **A fast website.** The showcase page is one HTML file with its styles inside. The film is requested only after the first screen is painted, and a smaller file goes to slow connections.

More in [docs/architecture.md](docs/architecture.md).

## Status

A personal project before its first pilot. It has no usage figures, and this section will change only when there are real ones. The example businesses, their prices and phone numbers are invented; the numbers come from the range reserved for fiction in Germany.

## Run it

Requires Node.js 22 or newer.

```bash
npm install
npm run dev          # the live app on http://localhost:8788
npm run build:site   # the website and the demo in docs/
npm run build && npm test
npm run lint
```

The first build creates `.setup-code`, a one-time code for the first administrator. Open `/admin/`, enter it and choose a PIN. Git ignores the file; the worker stores only its hash.

## Deploy

1. Create a D1 database and a Cloudflare Pages project, and bind the database as `DB`.
2. Run `SITE_URL=https://your-project.pages.dev npm run build` and upload `dist/`. The schema is created on the first request.
3. The website needs no deployment step: GitHub Pages serves `docs/` from the main branch.

## Stack

JavaScript (ES modules) · Cloudflare Workers, Pages and D1 · service worker, Web Push, WebAssembly, Geolocation · Leaflet, OpenStreetMap, Nominatim, OSRM · esbuild, ESLint, Prettier, `node:test`, GitHub Actions

## Media

People, places and businesses in the photos and in the film are AI-generated. [How the film was made](docs/film.md).

---

Designed and built by [tyr2604-cyber](https://github.com/tyr2604-cyber).
