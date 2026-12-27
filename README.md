# Multi

**One app for a whole small town: food, taxi, services and leisure.**

[Live app](https://multi-misto.pages.dev) · [Promo video, 43 s](https://tyr2604-cyber.github.io/multi/) · [Architecture](docs/architecture.md) · [Case study in Russian](docs/case-study.ru.md)

![Customer, restaurant page, courier, kitchen and administrator screens](docs/img/screens.webp)

## Promo video

[![Five frames from the promo video](docs/promo/frames.webp)](https://tyr2604-cyber.github.io/multi/)

[Watch the video](https://tyr2604-cyber.github.io/multi/) (vertical, Ukrainian captions). [How it was made](docs/promo/README.md).

## Why

In a small town, dinner is ordered in one chat, a taxi in another, and a plumber's number is passed on by neighbours. Locals live with it. For someone who has just moved in, the town is invisible: they know nobody to ask, and may not speak the language yet.

Large delivery and taxi services rarely come to towns this size. Local businesses, couriers and drivers are already there; they lack one shared place. Multi is that place.

- **For residents and newcomers:** menus with prices, a taxi fare before the ride, services and dozens of example places to go (bowling, cinema, horse riding, pottery, paddleboarding, sauna and more) in one search, in Ukrainian, Russian and English. No registration.
- **For businesses:** orders go straight to a kitchen board, with a stop list, table bookings and settlements.
- **For couriers and drivers:** pay, distance and route are visible before accepting an order.
- **During power cuts:** a saved menu and phone numbers open without a connection.

## What is inside

Seven installable web apps share one code base and one server:

| App                  | Path           | What it does                                                       |
| -------------------- | -------------- | ------------------------------------------------------------------ |
| Customer             | `/`            | search, price comparison, cart, table booking, taxi, live tracking |
| Restaurant and shop  | `/restaurant/` | kitchen board, menu, stop list, tables, money                      |
| Courier              | `/courier/`    | nearby orders, one button per step, earnings                       |
| Driver               | `/driver/`     | rides with fare and route, navigation                              |
| Taxi company         | `/taxi/`       | fleet, rates, rides                                                |
| Services and leisure | `/partner/`    | requests, price list                                               |
| Administrator        | `/admin/`      | approvals, live map, commission, settings                          |

Nobody works before the administrator approves their application.

## Engineering notes

- **No framework and no runtime dependencies.** Templates render to strings and a small DOM diff applies only the differences, so animations and typing survive updates. Leaflet loads only when a map is on screen.
- **Live updates on a free plan.** Long polling watches a single version row. Moving cars do not bump it, so one courier on the road does not wake every phone in town.
- **The server owns the rules.** Prices, commissions and status changes live in [`src/shared/rules.js`](src/shared/rules.js), used by both sides. A price sent by a phone is ignored.
- **Conflicts are expected.** Orders are saved with compare-and-set; table reservations rely on a primary key, so one table is never sold twice.
- **Privacy by default.** A courier sees the name, phone number and address only after taking the order. PINs are stored as salted PBKDF2 hashes, pushes carry no content.

More in [docs/architecture.md](docs/architecture.md).

## Status and numbers

The project is at the pilot stage. It has no public usage statistics yet, and this section will change only when there are real ones.

- 7 apps, 3 languages, 1 production dependency (Leaflet)
- about 105 KB of gzipped JavaScript on the first visit, all dictionaries included
- 27 automated tests, including the full path of an order against a real D1 database
- every screen checked at 7 sizes from 320 to 1440 px, in light and dark themes

## Run it locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev     # http://localhost:8788
npm test        # after npm run build
npm run lint
```

The first build creates `.setup-code`, a one-time code for the first administrator. Open `/admin/`, enter it and choose a PIN. The file is ignored by git; the worker stores only its hash.

## Deploy

1. Create a D1 database and a Cloudflare Pages project.
2. Bind the database to the project as `DB`.
3. Run `SITE_URL=https://your-project.pages.dev npm run build` and upload `dist/`.

The schema is created on the first request.

## Stack

JavaScript (ES modules), CSS animation, WebP, SVG · Cloudflare Pages, Workers and D1 · Web Push, Service Worker, Geolocation · Leaflet, OpenStreetMap, Nominatim, OSRM · esbuild, ESLint, Prettier, `node:test`, GitHub Actions

## Content

The gut11 menu and photos belong to the restaurant. Other businesses in the catalogue are examples, are labelled as such, and can be hidden by the administrator. Their pictures are AI-generated illustrations; where a gut11 dish has no photo, an example picture is shown and the menu says so. Map data © OpenStreetMap contributors.
