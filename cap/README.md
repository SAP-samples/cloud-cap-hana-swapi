# Star Wars CAP Showcase

A learning-focused SAP Cloud Application Programming Model (CAP) sample built on the Star Wars universe. Every feature in this repo exists to demonstrate a **real production pattern** — not just to make it run.

> **Jump to a learning track:** [Beginner](#-beginner-track) · [Intermediate](#-intermediate-track) · [Advanced](#-advanced-track)

---

## Project Structure

| Path | Purpose |
| --- | --- |
| [`db/schema.cds`](https://github.com/SAP-samples/cloud-cap-hana-swapi/blob/main/cap/db/schema.cds) | Domain model – entities, types, associations |
| [`db/hana/`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/cap/db/hana) [`db/sqlite/`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/cap/db/sqlite) [`db/postgres/`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/cap/db/postgres) | Profile-specific model extensions |
| [`srv/*-service.cds`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/cap/srv) | Service definitions – projections, actions, functions |
| [`srv/*-fiori.cds`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/cap/srv) | Fiori/UI5 annotations (kept separate from service contracts) |
| [`srv/episode-service.cds`](https://github.com/SAP-samples/cloud-cap-hana-swapi/blob/main/cap/srv/episode-service.cds) | Read-only `StarWarsEpisode` service (OData v4, GraphQL, REST) |
| [`srv/episode-fiori.cds`](https://github.com/SAP-samples/cloud-cap-hana-swapi/blob/main/cap/srv/episode-fiori.cds) | Fiori annotations for the Episodes list |
| [`srv/services-auth.cds`](https://github.com/SAP-samples/cloud-cap-hana-swapi/blob/main/cap/srv/services-auth.cds) | Centralized authorization – `@requires` / `@restrict` |
| [`srv/*.js`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/cap/srv) | Service handlers – `before` / `on` / `after` hooks |
| [`test/`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/cap/test) | Automated tests by layer (model, service, handler) |
| [`docs/`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/cap/docs) | Architecture, learning path, cheat sheet, pitfalls |
| [`labs/`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/cap/labs) | Hands-on exercises with guided steps |
| [`app/`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/cap/app) | Fiori web apps (People, Media, Film, Show) + launchpad (`launchpadPage.html`) |
| [`../scripts/scraper/`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/scripts/scraper) | Wookieepedia scraper — rate-limited MediaWiki API crawler |
| [`../scripts/data/raw/`](https://github.com/SAP-samples/cloud-cap-hana-swapi/tree/main/scripts/data/raw) | Scraped JSON output loaded by `convertData.js` |

## Architecture at a Glance

```text
Client (Fiori / REST / GraphQL)
        │
        ▼
┌─────────────────────────────────────┐
│         CAP Service Layer (srv/)    │
│  ┌────────────┐  ┌───────────────┐  │
│  │ *-service  │  │ *-fiori.cds   │  │
│  │   .cds     │  │  (UI annot.)  │  │
│  └────────────┘  └───────────────┘  │
│  ┌─────────────────────────────┐    │
│  │  *.js handler lifecycle     │    │
│  │  before → on → after        │    │
│  └─────────────────────────────┘    │
└─────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────┐
│         Domain Model (db/)          │
│  schema.cds + profile extensions    │
└─────────────────────────────────────┘
        │
        ▼
┌───────────────────────────────────────────┐
│  Persistence (profile-selected at runtime) │
│  SQLite (dev) · SAP HANA (prod) · PG       │
└───────────────────────────────────────────┘
```

See [docs/cap-architecture.md](docs/cap-architecture.md) for the full annotated diagram.

---

## Learning Tracks

### 🟢 Beginner Track

*Goal: understand CDS modeling and how CAP exposes it automatically.*

| # | Task | Where to look |
| --- | --- | --- |
| 1 | Read `db/schema.cds` — find entities, types, associations | [db/schema.cds](db/schema.cds) |
| 2 | Start the app (`npm run sqlite`) and browse `/odata/v4/StarWarsPeople/People` | [people-service.cds](srv/people-service.cds) |
| 3 | Open Swagger UI at `http://localhost:4004/api-docs` | [server.js](srv/server.js) |
| 4 | Understand how `@mandatory`, `@assert.range`, `@assert.format` work | [db/schema.cds](db/schema.cds) |
| 5 | Find the `Episode` entity and its parent `Show` — notice the `Composition of many` | [db/schema.cds](db/schema.cds) |
| 6 | Complete **Lab 01** (add a new entity) | [labs/lab-01-model/](labs/lab-01-model/README.md) |
| 7 | Open the Fiori launchpad at `http://localhost:4004/launchpadPage.html` and explore all four apps | [app/](app/) |

### 🟡 Intermediate Track

*Goal: understand service handlers, events, and custom operations.*

| # | Task | Where to look |
| --- | --- | --- |
| 1 | Trace the full `before → on → after` handler lifecycle for People | [people-service.js](srv/people-service.js) |
| 2 | Call the `rename` bound action via HTTP | [people-service.cds](srv/people-service.cds) |
| 3 | Call the `countByGender` unbound function | [people-service.cds](srv/people-service.cds) |
| 4 | Understand how notifications + domain events are emitted | [people-service.js](srv/people-service.js) |
| 5 | Compare `StarWarsEpisode` (read-only, no `.js` handler) with `StarWarsPeople` (full lifecycle) | [episode-service.cds](srv/episode-service.cds) |
| 6 | Complete **Lab 03** (add your own hook) | [labs/lab-03-handler/](labs/lab-03-handler/README.md) |

### 🔴 Advanced Track

*Goal: master authorization, testing by layer, and multi-profile deployment.*

| # | Task | Where to look |
| --- | --- | --- |
| 1 | Study the role matrix (`Viewer / Editor / Admin`) | [services-auth.cds](srv/services-auth.cds) |
| 2 | Read handler-level tests and understand what each layer tests | [test/handler.test.js](test/handler.test.js) |
| 3 | Compare SQLite vs HANA vs PG behavior | [docs/profile-comparison.md](docs/profile-comparison.md) |
| 4 | Work through common pitfalls | [docs/pitfalls.md](docs/pitfalls.md) |
| 5 | Complete **Lab 04** (add role-based auth) | [labs/lab-04-auth/](labs/lab-04-auth/README.md) |

---

## Quick Start

```bash
# Install dependencies
npm install

# Start with SQLite (no external services needed)
npm run sqlite

# Run all tests
npm run test

# Regenerate scraped Star Wars data (cache-first — fast from committed cache files)
npm run scrape

# Load Star Wars data into SQLite
npm run load_sqlite
```

Browse to <http://localhost:4004> to see the service index, Swagger UI, and Fiori preview.

---

## Runtime Profiles

| Profile | Command | Database | Use when |
| --- | --- | --- | --- |
| `sqlite` | `npm run sqlite` | SQLite (file) | Local development, no external services |
| `sqlite,open-viewer` | `npm run sqlite:open` | SQLite (file) | Zero-login local demos of `/viewer` (`DataService` open — dev only) |
| `hybrid` | `npm run watch` | SAP HANA HDI | Integrated local dev with HANA |
| `pg` | `npm run pg` | PostgreSQL | PostgreSQL-based environments |
| `production` | `cds-serve` | SAP HANA HDI | BTP production deployment |

See [docs/profile-comparison.md](docs/profile-comparison.md) for a full comparison of what changes between profiles.

---

## Security & Sample Scope

This project is an educational CAP sample and **not** a production security template:

* **Star Wars domain services (`@requires: 'any'`):** Intentionally public in [`srv/services-auth.cds`](srv/services-auth.cds) so all OData v4/v2, REST, GraphQL, MCP, and Fiori previews work out of the box. Use [Lab 04](labs/lab-04-auth/README.md) to enable role-based restrictions (`Viewer`, `Editor`, `Admin`).
* **`DataService` (`/-data`, backing `/viewer`):** Defaults to `@requires: 'admin'` in [`srv/services-auth.cds`](srv/services-auth.cds) because `dataSource=db` reads every persisted table directly (including outbox and change-log tables). Locally, sign in as `alice` with an empty password (the same mocked user used by `/data-inspector-ui/`). For zero-login local demos only, run `npm run sqlite:open` (activates [`srv/profiles/open-viewer/index.cds`](srv/profiles/open-viewer/index.cds)).
* **Inspection endpoint (`/model/`):** [`srv/server.js`](srv/server.js) exposes the compiled `db` CSN JSON for learning/debugging; remove or protect it before deploying as a real application.

---

## CDS Configuration Notes

* `cds.requires.queue: true` — enables the persistent outbox queue for reliable event delivery.
* `cds.requires.middlewares: true` — enables the full CAP middleware chain (CORS, authentication, etc.).
* PostgreSQL credentials are intentionally **not hardcoded**; provide them via `.env` (see `cap/.env`).

---

## Validation Commands

```bash
npm run test               # full model + handler test suite
npm run test:profile       # fast profile-scoping regression gate (use in CI)
npm run test:migration     # data conversion / migration tests
```

---

## Learning Resources

| Resource | Link |
| --- | --- |
| CAP Architecture (this repo) | [docs/cap-architecture.md](docs/cap-architecture.md) |
| Learning Path | [docs/learning-path.md](docs/learning-path.md) |
| CAP Cheat Sheet | [docs/cap-cheat-sheet.md](docs/cap-cheat-sheet.md) |
| Profile Comparison | [docs/profile-comparison.md](docs/profile-comparison.md) |
| Common Pitfalls | [docs/pitfalls.md](docs/pitfalls.md) |
| Hands-on Labs | [labs/README.md](labs/README.md) |
| Official CAP Docs | <https://cap.cloud.sap/docs/> |

---

## Upgrade Notes

* **Breaking change**: legacy value-help helper endpoints were removed in favor of `*Values` entities.
  Update using [docs/value-help-migration.md](docs/value-help-migration.md).
