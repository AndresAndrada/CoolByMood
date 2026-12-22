# Planned Routes and Project Conventions

This document is the single source of truth for the **implemented and planned routes**
and the structural conventions of the coolbymood project (RF-016).

## Route status

| Route                | Purpose                                                        | Status |
| -------------------- | -------------------------------------------------------------- | ------ |
| `/`, `/about-us` | Storefront and brand information. | Public |
| `/products`, `/products/[slug]` | Catalog and customizable product details. | Public |
| `/cart`              | Shopping cart review and quantity management.                  | Implemented (Spec 002) |
| `/checkout`          | Guest checkout form and WhatsApp handoff.                      | Implemented (Spec 002) |
| `/api/cart/validate` | Server-authoritative cart pricing and stock validation (POST). | Implemented (Spec 002) |
| `/api/checkout`      | Re-validates the order and returns the WhatsApp handoff (POST).| Implemented (Spec 002) |
| `/auth/sign-in` | Optional mock sign-in. | Public (Spec 004) |
| `/auth/sign-up` | Existing heading only; no registration. | Placeholder |
| `/profile` | View and edit the current account's profile. | Signed-in users (Spec 004) |
| `/admin` | Statistics dashboard. | Admin only, read-only (Spec 004) |
| `/admin/users` | Mock user names and roles. | Admin only, read-only (Spec 004) |
| `/admin/products` | Catalog products and ARS prices. | Admin only, read-only (Spec 004) |
| `/admin/orders` | Empty state explaining that orders are finalized via WhatsApp and not saved. | Admin only, read-only (Spec 005) |
| `/admin/roles` | Administration and customer permissions and current mock user counts, including zero. | Admin only, read-only (Spec 005) |
| `/api/products`      | Catalog data.                                                  | Planned |
| `/api/orders`        | Order creation and lookup.                                     | Planned |
| `/api/upload`        | Cloudinary media upload helper endpoint.                       | Planned |
| `/api/admin/*`       | Protected backoffice endpoints.                                | Planned |

The cart lives in per-tab `sessionStorage`. Both POST routes work without sign-in.
No order is persisted and no payment is processed. Guests requesting protected pages
are redirected to `/auth/sign-in`; customers requesting admin pages go to `/profile`.
The `(admin)` route group is not part of the URL. Admin writes and order management
are not implemented. See [setup and permissions](../README.md).

## Services purpose (RF-012)

The `services/` directory holds **domain and data logic**, kept separate from UI. Current
services:

- `services/cart-service.ts` — pure cart normalization, merge, totals and validation against an injected catalog.
- `services/whatsapp-service.ts` — deterministic Spanish order message and `wa.me` URL builder.
- `services/authService.ts` — server-side mock authentication, session checks and profile updates.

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

Never commit private environment files. Keep `.env.example` free of secrets.
The server reads mock passwords at sign-in and validates the WhatsApp destination at checkout.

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
