# Planned Routes and Project Conventions

This document is the single source of truth for the **implemented and planned routes**
and the structural conventions of the coolbymood project (RF-016).

## Route status

| Route                | Purpose                                                        | Status |
| -------------------- | -------------------------------------------------------------- | ------ |
| `/cart`              | Shopping cart review and quantity management.                  | Implemented (Spec 002) |
| `/checkout`          | Guest checkout form and WhatsApp handoff.                      | Implemented (Spec 002) |
| `/api/cart/validate` | Server-authoritative cart pricing and stock validation (POST). | Implemented (Spec 002) |
| `/api/checkout`      | Re-validates the order and returns the WhatsApp handoff (POST).| Implemented (Spec 002) |
| `/admin`             | Minimal backoffice for catalog, pricing, stock, and orders.    | Build-safe placeholder only (no functionality) |
| `/api/products`      | Catalog data.                                                  | Planned |
| `/api/orders`        | Order creation and lookup.                                     | Planned |
| `/api/upload`        | Cloudinary media upload helper endpoint.                       | Planned |
| `/api/admin/*`       | Protected backoffice endpoints.                                | Planned |

`/cart` and `/checkout` are implemented as guest, front-end-only flows in Spec 002: the cart
lives in per-tab `sessionStorage` and the order is handed off to WhatsApp. No order is
persisted and no payment is processed. `/admin` exists **only as a build-safe placeholder**
(Spanish metadata with noindex/nofollow, a heading and a short Spanish note); admin
functionality remains future and out of scope. Catalog, order, upload and admin API routes
are not implemented yet.

## Services purpose (RF-012)

The `services/` directory holds **domain and data logic**, kept separate from UI. Current
services:

- `services/cart-service.ts` — pure cart normalization, merge, totals and validation against an injected catalog.
- `services/whatsapp-service.ts` — deterministic Spanish order message and `wa.me` URL builder.

Future services will include order calculation for persistence, Cloudinary upload and
Sequelize-backed database services.

## Persistence targets (RF-014)

Persistence is planned with **Sequelize** (PostgreSQL). The intended models live under
`models/`:

- `Product`
- `ProductVariant`
- `Order`
- `OrderItem`

Database migrations will live in `migrations/` and seed data in `seeders/`.

These directories are **placeholders only** right now — they contain `.gitkeep` files and
**no Sequelize/PG dependencies or model/migration code** have been added yet.

## Cloudinary configuration home (RF-015 / RD9)

Cloudinary configuration will live in `lib/cloudinary.ts`. This file is **documented only**
— it is not implemented yet and no Cloudinary dependency is added.

## Server-side authoritative pricing and stock (RF-020)

Prices, totals, and stock values sent from the client are **never trusted**. In the cart and checkout flows the server computes and validates all authoritative values before generating the WhatsApp handoff payload; future order persistence will follow the same rule.

## No-secrets rule (RNF-005)

Never commit secrets or `.env*` files. Configuration is read from environment variables and
validated at startup. `.env.example` is tracked with a clearly fake placeholder; `.env.local` is ignored and never committed. Secrets must not appear in source, logs, or documentation.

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
