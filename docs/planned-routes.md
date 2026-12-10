# Planned Routes and Project Conventions

This document is the single source of truth for the **planned (not yet implemented) routes**
and the structural conventions of the coolbymood project (RF-016).

> Spec 001 (Project Structure & Core Screens) **does not implement** the behavior of the
> routes listed below. They are documented here only so the future scope is clear.

## Planned future routes (NOT implemented in Spec 001)

| Route              | Purpose (future)                                              | Status    |
| ------------------ | ------------------------------------------------------------- | --------- |
| `/cart`            | Shopping cart review and quantity management.                 | Planned   |
| `/checkout`        | Guest checkout form and WhatsApp handoff.                     | Planned   |
| `/admin`           | Minimal backoffice for catalog, pricing, stock, and orders.   | Planned   |
| `/api/*`           | Backend Route Handlers.                                       | Planned   |

Example API routes (future):

- `/api/products` — catalog data.
- `/api/orders` — order creation and lookup.
- `/api/upload` — Cloudinary media upload helper endpoint.
- `/api/admin/*` — protected backoffice endpoints.

In this increment, none of these routes exist or handle requests. No cart, checkout, admin,
or API behavior is implemented.

## Services purpose (RF-012)

The `services/` directory holds **domain and data logic**, kept separate from UI. Future
services will include:

- Order calculation (pricing, totals, stock validation).
- WhatsApp message builder (order summary and payment alias handoff).
- Cloudinary upload helper.
- Database services (Sequelize-backed persistence).

`services/` currently contains only a `.gitkeep` placeholder.

## Persistence targets (RF-014)

Persistence is planned with **Sequelize** (PostgreSQL). The intended models live under
`models/`:

- `Product`
- `ProductVariant`
- `Order`
- `OrderItem`

Database migrations will live in `migrations/` and seed data in `seeders/`.

These directories are **placeholders only** right now — they contain `.gitkeep` files and
**no Sequelize/PG dependencies or model/migration code** have been added in this increment.

## Cloudinary configuration home (RF-015 / RD9)

Cloudinary configuration will live in `lib/cloudinary.ts`. This file is **documented only**
— it is not implemented and no Cloudinary dependency is added in this increment.

## Server-side authoritative pricing and stock (RF-020)

Prices, totals, and stock values sent from the client are **never trusted**. In future
cart, checkout, and order flows the server computes and validates all authoritative values
before persisting an order or generating a WhatsApp handoff payload.

## No-secrets rule (RNF-005)

Never commit secrets or `.env*` files. Configuration is read from environment variables and
validated at startup. Secrets must not appear in source, logs, or documentation.

## Runtime requirement (RNF-008)

**Node `>=22.18`** is required. This version is needed for `node --test` type-stripping when
`.mjs` test files import `.ts` modules directly.

## Conventions

- **Language:** customer-facing copy in **Spanish (Argentina)**; code, API contracts,
  database schemas, and technical docs in **English**.
- **Naming:** route segments and component files use **kebab-case**.
- **Components:** `components/` is presentation-only; no data fetching or business logic.
- **Separation:** client state/fetching in `hooks/`; domain/data logic in `services/` and
  `lib/`; persistence in `models/` + `migrations/` + `seeders/`.
