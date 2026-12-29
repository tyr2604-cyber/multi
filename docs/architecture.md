# Architecture

```mermaid
flowchart LR
  subgraph Phone
    C[customer.js] & W[work.js] --> S[(localStorage)]
    SW[Service worker]
  end
  C & W -- "JSON /api/*" --> API[Pages worker]
  API --> DB[(D1)]
  API -- "empty push" --> SW
  SW -- "/api/note" --> API
  C & W --> OSM[OpenStreetMap, Nominatim, OSRM]
```

## Layout

```
src/
  apps.js             the seven installable apps
  shared/             rules, built-in catalogue; imported by both sides
  client/
    core/             store, repainting, map, translation, photos, sounds
    customer/         one file per customer screen
    roles/            work apps: access, rider, partner, admin
    i18n/             German; English is the source language
  server/
    api.js            request pipeline
    routes/           handlers
    orders.js         creating an order and moving it forward
    state.js          what each person is allowed to see
  sw/                 offline shell and notifications
  demo/               the server inside the browser: D1 on SQLite, sample town
site/                 the showcase page, its two languages and its build
scripts/build.js      pages, manifests, bundles, worker, demo
test/                 rules, dictionaries, API, demo
```

## Request pipeline

`api.js` identifies the caller, reads the body, runs one handler from a table and, for handlers marked `changes`, bumps the shared version. Handlers receive one context object and throw `E(status, message)`; the message is shown to the person as it is.

## Live updates

A screen holds `GET /api/wait?v=<version>`. The worker compares the version every 1.8 seconds and answers when it changes or after about 25 seconds. Only people at work and customers with an open order poll this way; everyone else checks once a minute.

The trade-off is deliberate. WebSockets would need Durable Objects; polling one row costs a primary-key read, fits the free plan and survives a phone that sleeps. The price is a delay of up to two seconds.

The free plan allows 100,000 requests a day, which is about 30 people working at the same time all day. Beyond that the next step is a paid plan or Durable Objects, and only `store.js` and `routes/live.js` would change.

## The demo without a server

```mermaid
flowchart LR
  A[Customer] & B[Kitchen] & C[Courier] & D[Driver] -- "fetch api/*" --> SW[Service worker]
  subgraph Browser
    SW --> W[src/server, unchanged]
    W --> S[(SQLite in WebAssembly)]
    S --> I[(IndexedDB)]
  end
```

`src/demo/d1.js` implements the few D1 methods the server uses, including the rollback of a failed batch, which the double-booking check depends on. The worker itself does not know where it runs. Four pages share one database because they share one service worker. `movement.js` moves couriers along their orders, since nobody really rides.

The price is a download of about 340 KB for SQLite when the demo opens. The showcase page never loads it.

## Data

Records are JSON documents in one table with four indexed columns: owner, customer, courier and status. It keeps the schema stable while the product is still changing. Every order update is a compare-and-set on `rev`; the loser of a race gets a 409 and a fresh state.

A table reservation inserts four half-hour slots with a composite key. The database, not the application, decides who was first.

## Access

| Data                | Customer      | Courier or driver      | Business   | Administrator   |
| ------------------- | ------------- | ---------------------- | ---------- | --------------- |
| Own orders          | yes           | yes                    | yes        | all             |
| Customer contacts   | own           | after taking the order | own orders | yes             |
| Position of a rider | current order | own                    | no         | everyone online |
| Commission rate     | no            | own                    | own        | all, editable   |

Customers have no accounts. A random id stays on the phone and the database keeps its hash. Staff sign in with a phone number and a PIN; attempts are limited per number and per address. PINs are hashed with PBKDF2 at 100,000 rounds, the most Cloudflare allows, and compared in constant time. An unknown number takes as long to refuse as a known one.

## Personal data

- Network addresses are never stored. Attempt limits use a hash that changes every day.
- `forget` removes the name, phone, address and exact points from finished orders of the person who asks. Sums and dishes stay for the books.
- The same happens by itself 90 days after an order. The clean-up runs together with new orders, so no scheduler is needed.
- Pushes carry no text, so Google, Apple and Mozilla see only that something happened.

## Known limits

- PINs have six digits, so protection depends on attempt limits, not on length.
- Payment is cash or a bank transfer confirmed by the partner; there is no online payment.
- Nominatim and OSRM are public services for light use. A busy town needs its own instance or a provider.
- Working hours use one time zone, `Europe/Berlin`.
