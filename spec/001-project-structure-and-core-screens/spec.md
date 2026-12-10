# Spec 001 — Project Structure & Core Screens

- **Status:** Ready for QA review
- **Scope:** Foundational folder structure, routing skeleton, component-convention, and the three core customer-facing screens (home, products catalog + detail, about-us) for the coolbymood MVP.
- **Out of scope for this spec:** Cart, guest checkout, admin panel, API route handlers, database/Sequelize wiring, Cloudinary upload wiring, WhatsApp message generation. These are referenced only as placeholders (see RF-016) so future specs have a stable structure to build on.
- **Conventions source:** `docs/constitution.md`, `AGENTS.md`.
- **Language:** Code, identifiers, contracts, schemas, filenames in **English**. Customer-facing UI copy in **Spanish (Argentina)**.
- **Currency / market:** ARS (`$`), Córdoba, Argentina. Delivery-only, guest checkout (email optional), no Mercado Pago, WhatsApp + payment alias closure.

> This document describes **WHAT** and **WHY** only. No tech-stack implementation, no code. Files, code and pure-function details belong in `plan.md`.

---

## 1. Background & Goal

The repo is a fresh Next.js App Router project. Only `app/layout.tsx` and `app/page.tsx` exist, plus default styles/config. The goal of this first increment is to establish a **modular, predictable structure** and the **three core screens** so that later increments (cart, checkout, admin, WhatsApp handoff) can be added without re-architecting.

The structure must make the separation of concerns explicit and enforceable:
- UI/presentation components in `components/<context>/<component>`.
- Client state & data fetching in `hooks/`.
- Domain/data logic in `services/`.
- Shared utilities & config (including future Cloudinary config) in `lib/`.
- Persistence models/migrations/seeders in `models/`, `migrations/`, `seeders/` (directories created as placeholders, wiring deferred — see RD4).

---

## 2. Requirements

Requirements use **EARS** phrasing where natural, plus Given/When/Then or checklist acceptance criteria so each requirement can be validated independently.

### 2.1 Structure & Routing

#### RF-001 — Top-level modular folder structure exists
**The** project structure **shall** contain the following top-level directories: `app/`, `components/`, `hooks/`, `services/`, `lib/`, plus the persistence placeholders `models/`, `migrations/`, `seeders/`.
**Acceptance criteria**
- [ ] Given a clean checkout, when the directory tree is listed, then `app/`, `components/`, `hooks/`, `services/`, `lib/`, `models/`, `migrations/`, `seeders/` each exist.
- [ ] Each non-`app` directory contains at least a `.gitkeep` (or equivalent placeholder) so the convention is visible even before content is added.
- [ ] No concatenated/ambiguous folder names (e.g. `hooksandservices`); each concern lives in its own directory.

#### RF-002 — Home screen route
**When** the visitor navigates to `/`, **the** app **shall** render the store home screen with the shared navbar and footer.
**Acceptance criteria**
- [ ] The home screen is served at `/` and returns HTTP 200.
- [ ] The home screen composes: navbar, a hero/intro block, a featured-products block, and footer.
- [ ] All visible headings/body copy are in Spanish.
- [ ] The default "Create Next App" placeholder content is removed/replaced.

#### RF-003 — Products catalog route (PLP)
**When** the visitor navigates to `/products`, **the** app **shall** render a listing of product/service categories with cards.
**Acceptance criteria**
- [ ] The catalog route is `/products` (lowercase kebab-case).
- [ ] The page renders a **presentation-only** filter region (a static filter UI with no filtering logic this increment), a product grid of cards, and at least one category grouping (Textiles, Drinkware/Objects, Stationery/Planners, Stickers per constitution §2).
- [ ] Filters do not filter/wire any state or data this increment; no `use-product-filters` behavior is added.
- [ ] Each card shows product name, ARS price formatted with `$`, and a link to `/products/[slug]`.
- [ ] Product data is mocked/static for this increment (see RD5); the source is documented in code.
- [ ] All customer-facing text is in Spanish.

#### RF-004 — Product detail route (PDP)
**When** the visitor navigates from a product card to that product's detail route, **the** app **shall** render a detail view with variant selection and a personalization-notes input.
**Acceptance criteria**
- [ ] Route is `/products/[slug]` (lowercase kebab-case).
- [ ] Detail view shows: product title, description, ARS price, variant/size/model selector (when the product defines variants), and a personalization-notes field (design/text/color/idea/references).
- [ ] Selecting a variant updates the displayed selection in the UI (client interaction handled via a hook — see RF-011).
- [ ] The personalization field is present and empty by default; it does not itself submit an order (cart/checkout are out of scope here).
- [ ] All customer-facing text is in Spanish.

#### RF-005 — About-us route
**When** the visitor navigates to `/about-us`, **the** app **shall** render the brand story and the process/delivery explanation.
**Acceptance criteria**
- [ ] Route segment is `/about-us` (lowercase kebab-case).
- [ ] The page includes blocks for: brand story, personalization/sublimation process, sticker process, and Córdoba home-delivery + WhatsApp closure.
- [ ] Copy explains that ordering is finalized via WhatsApp and payment via alias, and that delivery is home-delivery only (no in-store pickup).
- [ ] All customer-facing text is in Spanish.

#### RF-006 — Shared layout owns navbar & footer
**The** root layout **shall** own the navbar and footer so every core screen renders them consistently.
**Acceptance criteria**
- [ ] Given any core route (`/`, `/products`, `/products/[slug]`, `/about-us`), when rendered, then exactly one navbar and one footer appear.
- [ ] Navbar contains links to Home (`/`), Products (`/products`), and About-us (`/about-us`) using the Next.js navigation mechanism (not raw full-page reloads).
- [ ] Navbar omits cart/checkout/admin links until those routes are implemented (see RD7).
- [ ] Navbar/footer are imported from their `components/dashboard/` modules (see RF-007) and are not re-implemented per page.
- [ ] `app/layout.tsx` sets `lang="es-AR"` and a Spanish site title/description (see RNF-004).

#### RF-016 — Planned routes are placeholders only
**Where** cart, checkout, admin, and API routes are part of the broader MVP, **this** increment **shall** reference them as documented placeholders without implementing their behavior.
**Acceptance criteria**
- [ ] A "Planned routes" note at a concrete location — `docs/planned-routes.md` — lists `/cart`, `/checkout`, `/admin`, and `/api/*` as future work.
- [ ] No cart/checkout/admin behavior is implemented or claimed in this increment.
- [ ] Navbar exposes no links to unimplemented routes (no dead links, no disabled/"coming soon" links) — see RD7.

### 2.2 Component Modularization

#### RF-007 — `components/dashboard/` module (storefront shell)
**The** system **shall** provide a `components/dashboard/` module that is the **storefront shell** (navbar, footer, hero, featured-products building blocks) — **not** the future admin panel.
**Acceptance criteria**
- [ ] Contains at minimum: navbar component, footer component, hero/intro block, featured-products block.
- [ ] Each component lives at `components/dashboard/<component>.tsx` (file-per-component — see RD3).
- [ ] Components are presentation-only (no data fetching, no business rules).
- [ ] "dashboard" here means the customer storefront shell; the future admin panel will live under `components/admin/` (or a dedicated admin route group) in a later spec — no admin code is placed here.

#### RF-008 — `components/products/` module
**The** system **shall** provide a `components/products/` module containing listing/filters/cards, variant selection/personalization, and the detail view components.
**Acceptance criteria**
- [ ] Contains at minimum: product card, product grid/listing, filters, variant selector, personalization-notes input, and detail-view composition.
- [ ] Each component lives at `components/products/<component>.tsx` (file-per-component — see RD3).
- [ ] Components are presentation-only; they receive data and callbacks via props.

#### RF-009 — `components/about-us/` module
**The** system **shall** provide a `components/about-us/` module containing brand-story, process (sublimation + stickers), and delivery/WhatsApp-closure blocks.
**Acceptance criteria**
- [ ] Contains at minimum: brand-story block, process block(s), and delivery+WhatsApp closure block.
- [ ] Each component lives at `components/about-us/<component>.tsx` (file-per-component — see RD3).
- [ ] Components are presentation-only.

#### RF-010 — Components are presentation-only
**The** components **shall** contain UI/presentation markup and props handling only; they **shall not** perform data fetching, database access, or domain calculations.
**Acceptance criteria**
- [ ] No component imports a Sequelize model, a service that hits the DB, or performs a `fetch` to an API directly (data flows via props/hooks).
- [ ] Any client state is delegated to a hook in `hooks/` (RF-011).
- [ ] A reviewer can confirm each component in the three modules is a pure presentation unit.

#### RF-019 — Naming conventions
**The** project **shall** use kebab-case for route segments and component file names.
**Acceptance criteria**
- [ ] All route segments are lowercase kebab-case (`about-us`, `products`, `[slug]`).
- [ ] All component file names follow kebab-case (`product-card.tsx`, `variant-selector.tsx`, `brand-story.tsx`).
- [ ] Naming is applied consistently across all three modules.

### 2.3 Architecture & Domain Rules

#### RF-011 — Hooks module
**The** system **shall** provide a `hooks/` directory for reusable client state and data-fetching hooks.
**Acceptance criteria**
- [ ] At least one hook exists to support PDP client interaction (e.g. variant selection state) — this is the first concrete hook.
- [ ] Hooks contain state/fetching concerns only; no presentational JSX.
- [ ] Hook naming is descriptive and English (`use-variant-selection`, `use-product-filters`, etc.).

#### RF-012 — Services module
**The** system **shall** provide a `services/` directory for domain/data logic (future: order calculation, WhatsApp message builder, Cloudinary upload helper, DB services).
**Acceptance criteria**
- [ ] Directory exists with a documented purpose (placeholder acceptable for this increment).
- [ ] No service code is claimed as implemented beyond this increment's needs.
- [ ] Services, when added, are the single home for domain logic (not components, not pages).

#### RF-013 — Lib module
**The** system **shall** provide a `lib/` directory for shared utilities, config, validation schemas, and ARS formatting helpers.
**Acceptance criteria**
- [ ] Directory exists with a documented purpose.
- [ ] The ARS currency formatting helper lives here (see RF-018).

#### RF-014 — Persistence placeholders
**The** system **shall** create `models/`, `migrations/`, and `seeders/` directories as structural placeholders per `AGENTS.md`, **without** adding database dependencies or wiring in this increment (see RD4).
**Acceptance criteria**
- [ ] The three directories exist with `.gitkeep` placeholders.
- [ ] No Sequelize/pg dependency is added and no model/migration code is authored in this increment.
- [ ] A comment or doc note states these will hold `Product`, `ProductVariant`, `Order`, `OrderItem` per AGENTS.md.

#### RF-015 — Cloudinary config home
**The** repo **shall** reserve `lib/cloudinary.ts` as the documented home for Cloudinary configuration, without implementing upload behavior in this increment (see RD9).
**Acceptance criteria**
- [ ] `lib/cloudinary.ts` is designated (as a future file) as the Cloudinary config location.
- [ ] No `cloudinary` dependency is added and no upload helper is implemented in this increment.
- [ ] Secrets are never hardcoded; future config reads from environment variables (RNF-005).

#### RF-017 — Language separation
**The** system **shall** keep customer-facing text in Spanish and all code/identifiers/contracts in English.
**Acceptance criteria**
- [ ] Every user-visible string in home, catalog, PDP, about-us, navbar, footer is Spanish (Argentina tone).
- [ ] Component names, prop names, hook names, route/segment identifiers, and comments are English.
- [ ] No Spanish identifiers in code; no English user-facing copy (product/brand names excepted).

#### RF-018 — ARS currency presentation
**The** system **shall** present all prices in Argentine Pesos with the `$` symbol, formatted consistently.
**Acceptance criteria**
- [ ] Prices shown on cards and PDP render as `$` + localized number (e.g. `$12.500`).
- [ ] Formatting is centralized via `lib/format-ars.ts` (per RF-013) — not duplicated ad hoc in components.
- [ ] No other currency symbol appears in customer-facing UI.

#### RF-020 — Server-side authoritative pricing/stock (future-facing constraint)
**The** system **shall** treat all prices, totals, and stock as authoritative only when computed/validated on the server; client-provided values are never trusted.
**Acceptance criteria**
- [ ] This rule is recorded here as a binding constraint for future cart/checkout specs.
- [ ] No current screen computes a "final order total" or mutates stock (out of scope this increment).
- [ ] Any price shown in this increment is display-only and clearly derived from the documented mocked source.

#### RF-021 — MVP commercial constraints (future-facing)
**The** product **shall** operate as delivery-only, guest checkout (email optional), no Mercado Pago, with WhatsApp + alias closure; these constraints **shall** shape copy and future flow.
**Acceptance criteria**
- [ ] About-us and any relevant copy state home-delivery-only (no pickup) and WhatsApp/alias closure.
- [ ] No registration/account UI is introduced in this increment.
- [ ] No payment-gateway UI is introduced.

### 2.4 Non-Functional Requirements

#### RNF-001 — Build & type safety
**The** project **shall** pass `npm run build` and TypeScript strict checks with the new structure and pages.
**Acceptance criteria**
- [ ] `npm run build` succeeds.
- [ ] No TypeScript errors under `strict`.
- [ ] `npm run lint` passes.

#### RNF-002 — Accessibility baseline
**The** core screens **shall** meet a baseline of accessibility.
**Acceptance criteria**
- [ ] Navbar/footer use semantic landmarks (`<nav>`, `<footer>`, `<main>`).
- [ ] Only the root layout (`app/layout.tsx`) renders `<main>`; individual pages render a nested `<main>` **never** (avoid duplicate main landmarks).
- [ ] Images have Spanish `alt` text; form controls (personalization field, variant selector) have associated labels.
- [ ] Interactive elements are keyboard-reachable with visible focus.

#### RNF-003 — Responsive, mobile-first
**The** core screens **shall** be responsive and usable on mobile widths (Córdoba customers predominantly mobile).
**Acceptance criteria**
- [ ] Layout is mobile-first; the product grid uses 2 columns on small screens and 3 columns on desktop monitors.
- [ ] Navbar is a **condensed, JS-free** server component (no hamburger toggle, no client JS) usable on small screens.
- [ ] No horizontal overflow on core screens at ~360px width.

#### RNF-004 — SEO metadata per route
**The** core routes **shall** define Spanish `title`/`description` metadata.
**Acceptance criteria**
- [ ] Root layout defines a Spanish site title/description.
- [ ] Each static core route (`/products`, `/about-us`) exports its own Spanish `metadata`.
- [ ] The dynamic route `/products/[slug]` exports a `generateMetadata` function producing a Spanish, per-product title/description.
- [ ] `lang` is `es-AR` (RD6).

#### RNF-005 — No secrets / env discipline
**The** project **shall** never commit secrets or `.env` files and **shall** read config (future Cloudinary/DB) from environment variables.
**Acceptance criteria**
- [ ] No secret values are hardcoded in code or docs.
- [ ] `.env*` remains git-ignored (already true).
- [ ] Future config locations are documented to read from `process.env`.

#### RNF-006 — Server-first rendering
**The** core screens **shall** render as React Server Components by default, using client components only where interactivity is required.
**Acceptance criteria**
- [ ] Home, catalog, and about-us are server components.
- [ ] Only interactive pieces (variant selection, personalization input) are client components.
- [ ] The boundary between server and client components is documented in `plan.md`.

#### RNF-007 — Path alias consistency
**The** project **shall** use the `@/` path alias (already configured in `tsconfig.json`) for internal imports.
**Acceptance criteria**
- [ ] New imports use `@/components/...`, `@/hooks/...`, etc.
- [ ] No brittle deep relative paths across top-level directories.

#### RNF-008 — Testing strategy
**The** project **shall** define a testing approach using `node --test` for pure logic introduced by this increment (the ARS format helper), with a documented `test` script.
**Acceptance criteria**
- [ ] A `test` script is defined using `node --test` (run via `npm test`).
- [ ] The ARS format helper (RF-018) has at least one unit test.
- [ ] The unit test lives at `lib/format-ars.test.mjs` (a `.mjs` file, **not** `.ts`) and imports the helper via an explicit `./format-ars.ts` extension.
- [ ] No `tsconfig.json` change and no new dependency is required: because `.mjs` is outside TypeScript build type-checking, it avoids the TS5097 explicit-extension error while still letting `next build` succeed.
- [ ] The `.mjs` file also avoids the `MODULE_TYPELESS_PACKAGE_JSON` reparse ambiguity (or, if emitted, the warning is benign and documented).
- [ ] **Node.js `>=22.18` is required** (needed for native TypeScript execution of `./format-ars.ts` via `node --test`); this requirement is documented in `plan.md` and the test setup.
- [ ] Tests are listed as a task, not claimed as done here.

---

## 3. Assumptions

- The "core screens" in scope are: home (`/`), products catalog (`/products`), product detail (`/products/[slug]`), and about-us (`/about-us`).
- A single shared root layout hosts navbar/footer for all core routes (RD8).
- Product data is mocked/static in this increment (RD5); server-side authority (RF-020) applies to future persisted flows.
- Components use file-per-component layout (RD3).

---

## 4. Resolved Decisions

> All prior open questions are resolved. No open questions remain. These decisions are binding for this spec, `plan.md`, and `tasks.md`.

- **RD1 — Home route is `/`.**
  The store home/dashboard is served at `/` as the storefront entry point (SEO-friendly, natural landing for a customer store). `/dashboard` is not used. Note: `components/dashboard/` is the **storefront shell** module (navbar/footer/hero/featured), and naming it "dashboard" is a folder convention only — the future admin panel will live under `components/admin/` (or a dedicated admin route group), not here.

- **RD2 — Package manager is `npm`.**
  The repo already contains `package-lock.json` and no `pnpm-lock.yaml`, and `AGENTS.md` already documents `npm run dev` under Commands; only its "Package Manager: `pnpm`" stack line is inconsistent. Therefore all commands use `npm run ...` / `npm exec ...`, and `AGENTS.md` will be amended (one-line change: "Package Manager: `pnpm`" → "Package Manager: `npm`") as a specified step in `plan.md`/`tasks.md`. The coordinator presents that diff to the user for approval; this spec does not edit `AGENTS.md` directly.

- **RD3 — Component layout: file-per-component (`components/<name>/<component>.tsx`).**
  Components in scope are small leaf units; file-per-component avoids extra wrapper folders and keeps imports simple. No `index.tsx` wrapper folders are used.

- **RD4 — Scope is front-end only.**
  Create `models/`, `migrations/`, `seeders/` as `.gitkeep` placeholders and document the Cloudinary config home, but add **no** `sequelize`, `pg`, or `cloudinary` dependencies and no DB/upload wiring in this increment. Keeps the increment reviewable and avoids premature backend coupling.

- **RD5 — Product data is mocked/static this increment.**
  The catalog and PDP use a documented static/mock dataset; no DB seeding or API is required for this increment.

- **RD6 — `lang` attribute is `es-AR`.**

- **RD7 — Navbar omits cart/checkout/admin links until implemented.**
  No disabled or "coming soon" links; odometer-free navigation to only the implemented routes (`/`, `/products`, `/about-us`).

- **RD8 — Navbar/footer live in the root layout.**
  One shell for all core routes; route groups (for a future admin shell) can be introduced later.

- **RD9 — Cloudinary config home is `lib/cloudinary.ts`.**
  Designated as the future config location; no implementation or dependency in this increment.

- **RD10 — Routes are English kebab-case: `/`, `/products`, `/products/[slug]`, `/about-us`.**
  Route identifiers stay in English per RF-017; kebab-case per RF-019.

---

## 5. Out of Scope (this spec)

- Cart, guest checkout form, order persistence, WhatsApp message generation, admin panel, API route handlers.
- Sequelize models/migrations/seeders content, DB connection, Cloudinary upload implementation.
- Authentication, Mercado Pago, in-store pickup, user accounts.
