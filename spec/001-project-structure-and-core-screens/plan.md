# Implementation Plan — Spec 001 (Project Structure & Core Screens)

- **Status:** Ready for QA review
- **Source:** `spec/001-project-structure-and-core-screens/spec.md`
- **Approach:** Structural + presentational only. No DB, no Cloudinary, no cart/checkout/admin behavior.
- **Package manager:** `npm` (see RD2). All commands are `npm run ...` / `npm exec ...`.

---

## 0. Resolved Decisions (binding)

All prior open questions are resolved (see `spec.md` §4). Summary:

- **RD1** Home route: `/`. (`components/dashboard/` = storefront shell, not admin.)
- **RD2** Package manager: **`npm`**; amend `AGENTS.md` "Package Manager: `pnpm`" → "Package Manager: `npm`" (specified below, not edited here).
- **RD3** Components: file-per-component (`components/<name>/<component>.tsx`).
- **RD4** Front-end only; `models/`, `migrations/`, `seeders/` are `.gitkeep` placeholders; no sequelize/pg/cloudinary deps.
- **RD5** Product data: mocked/static.
- **RD6** `lang="es-AR"`.
- **RD7** Navbar omits cart/checkout/admin links (no disabled links).
- **RD8** Navbar/footer in root layout.
- **RD9** Cloudinary config home: `lib/cloudinary.ts` (designated, not implemented).
- **RD10** Routes: `/`, `/products`, `/products/[slug]`, `/about-us`.

**Runtime requirement:** Node.js **`>=22.18`** is required for the `node --test` ARS unit test to run native TypeScript (`./format-ars.ts`) without a build step (see §6 / RNF-008). Document via an `engines.node` note (e.g. in `package.json` / repo docs); no dependency needed.

### AGENTS.md one-line change (for coordinator approval — do NOT apply here)

- **File:** `AGENTS.md`
- **Change:** in the "Tech Stack & Environment" section, replace the line

  ```text
  - **Package Manager:** `pnpm`
  ```

  with

  ```text
  - **Package Manager:** `npm`
  ```

- **Rationale:** repo uses `package-lock.json` (no `pnpm-lock.yaml`); Commands already use npm. Present this diff to the user for approval before editing.

---

## 1. Design Decisions (with discarded alternatives)

| # | Decision | Rationale | Discarded alternative (why not) |
|---|----------|-----------|----------------------------------|
| D1 | Home at `/` | Natural storefront entry, SEO-friendly, matches "store home". | `/dashboard` — implies authenticated backoffice; reserved for future admin. |
| D2 | File-per-component `components/<name>/<component>.tsx` | Small leaf components; fewer folders, simpler imports. | Folder + `index.tsx` — more ceremony for tiny units. |
| D3 | Navbar/footer in root `app/layout.tsx` | One shell, consistent across screens (RF-006). | Per-page composition — duplication and drift. |
| D4 | Server Components by default; client only for interactive bits | RNF-006, fewer client bundles. | All-client — unnecessary bundle and worse SEO. |
| D5 | Static/mocked product data | Unblocks screens without backend (RD5). | Wait for Sequelize — blocks front-end work. |
| D6 | Persistence/Cloudinary dirs as placeholders only | Keeps spec reviewable; avoids premature deps (RD4). | Full Sequelize+Cloudinary scaffold — expands scope beyond structure/screens. |
| D7 | Centralize ARS formatting in `lib/format-ars.ts` | RF-018, single source of truth. | Inline `toLocaleString` per component — duplication/inconsistency. |
| D8 | Route segments in English kebab-case (`/products`, `/about-us`) | RF-017 code/identifiers English; RF-019 kebab-case. | Spanish segments (`/productos`) — mixes languages into routing contract. |
| D9 | npm + amend AGENTS.md | Matches existing lockfile and Commands section (RD2). | pnpm — would require new lockfile and contradicts repo state. |
| D10 | Omit unimplemented nav links | No dead/disabled links (RD7). | "Coming soon" links — noisy UX without value this increment. |

---

## 2. Proposed File Tree (to be created/modified)

```text
AGENTS.md                         # MODIFY (line only, upon approval): Package Manager pnpm -> npm  (RD2)
docs/
  planned-routes.md               # NEW: documents /cart, /checkout, /admin, /api/* as future work (RF-016)
app/
  layout.tsx                      # MODIFY: lang="es-AR", Spanish metadata, navbar+footer, <main> ONLY here
  page.tsx                        # REPLACE: home at `/` = hero + featured-products (server component; no nested <main>)
  globals.css                     # KEEP (design tokens later; minimal)
  products/
    page.tsx                      # PLP: presentational filters + product-grid (server component) + exports `metadata`
    [slug]/
      page.tsx                    # PDP: product-detail composition (server wrapper) + `generateMetadata`
  about-us/
    page.tsx                      # About-us composition (server component) + exports `metadata`
  # planned placeholders (NOT created now): cart/, checkout/, admin/, api/

components/
  dashboard/                      # STOREFRONT SHELL module (not admin; admin -> components/admin/ later)
    navbar.tsx                    # condensed, JS-free server component; links: Inicio (/), Productos (/products), Nosotros (/about-us)
    footer.tsx
    hero.tsx
    featured-products.tsx
  products/
    product-card.tsx
    product-grid.tsx
    product-filters.tsx           # presentation-only this increment (static UI, no filtering logic)
    variant-selector.tsx          # client component
    personalization-notes.tsx     # client component
    product-detail.tsx
  about-us/
    brand-story.tsx
    process-sublimation.tsx
    process-stickers.tsx
    delivery-whatsapp.tsx

hooks/
  use-variant-selection.ts        # first concrete client hook (RF-011)
  # (use-product-filters.ts NOT added this increment — filters are presentation-only)

services/
  .gitkeep                        # placeholder; future: order/WhatsApp/Cloudinary/DB services

lib/
  format-ars.ts                   # formatARS helper (RF-018)
  format-ars.test.mjs             # node --test (imports "./format-ars.ts"); Node >=22.18
  .gitkeep (only if lib stays otherwise empty)

models/    .gitkeep               # placeholder: Product, ProductVariant, Order, OrderItem later
migrations/.gitkeep
seeders/   .gitkeep
```

> Directory placeholders are created so RF-001/RF-014 are visibly satisfied without adding dependencies (RD4). `lib/cloudinary.ts` is documented as the future config home (RD9) but not created in this increment.

---

## 3. Ordered Implementation Steps

Each step lists the **FRs covered** and maps 1:1 to `tasks.md`.

1. **Documentation + directory skeleton** — Specify the `AGENTS.md` one-line change (RD2) for coordinator approval; create `docs/planned-routes.md` (RF-016) and `components/`, `hooks/`, `services/`, `lib/`, `models/`, `migrations/`, `seeders/` with `.gitkeep`; add a scope note (services purpose, persistence targets, `lib/cloudinary.ts` home, planned routes pointer, server-side pricing rule, no-secrets rule, Node `>=22.18` requirement). → **RF-001, RF-012, RF-014, RF-015, RF-016, RF-020, RNF-005, RNF-008**
2. **ARS formatter (pure) + test** — `lib/format-ars.ts` exporting `formatARS(value: number): string` (e.g. `12500 → "$12.500"`), `lib/format-ars.test.mjs` (imports `./format-ars.ts`), and `"test": "node --test"` script; document Node `>=22.18`. → **RF-013, RF-018, RNF-008**
3. **Dashboard module + root layout shell** — `navbar.tsx` (condensed, JS-free server component; links to `/`, `/products`, `/about-us` only), `footer.tsx`, `hero.tsx`, `featured-products.tsx`; update `app/layout.tsx` with `lang="es-AR"`, Spanish metadata, and navbar/footer + the single `<main>`. → **RF-006, RF-007, RF-010, RF-017, RF-019, RNF-002, RNF-004, RNF-006**
4. **Home screen** — replace `app/page.tsx` to compose `Hero` + `FeaturedProducts` (mock data); no nested `<main>`. → **RF-002, RF-017, RNF-003, RNF-006**
5. **Products module (presentational)** — `product-card.tsx` (uses `formatARS`), `product-grid.tsx`, `product-filters.tsx` (presentation-only, no filtering logic), `product-detail.tsx`, plus client `variant-selector.tsx` and `personalization-notes.tsx`. → **RF-008, RF-010, RF-017, RF-018, RF-019**
6. **Variant-selection hook** — `hooks/use-variant-selection.ts` (client state only). → **RF-011, RF-010**
7. **Catalog route** — `app/products/page.tsx` with static/mock product data + presentation-only filters + grid, and an exported Spanish `metadata`. → **RF-003, RF-017, RF-019, RNF-004, RNF-006**
8. **Product detail route** — `app/products/[slug]/page.tsx` using `product-detail` + client variant/personalization pieces, and an exported `generateMetadata` (Spanish per-product title/description). → **RF-004, RF-017, RF-019, RNF-004, RNF-006**
9. **About-us module + route** — `components/about-us/*` + `app/about-us/page.tsx` exporting Spanish `metadata`. → **RF-005, RF-009, RF-017, RF-019, RF-021, RNF-004**
10. **Verification pass** — `npm run build`, `npm run lint`, `npm test`; manual route checks (200s, single navbar/footer, single `<main>`, Spanish copy, `es-AR`, per-route metadata incl. dynamic `generateMetadata`, mobile width, `@/` imports). → **RNF-001, RNF-002, RNF-003, RNF-004, RNF-007**

---

## 4. Pure Functions

The only pure logic introduced by this increment is the currency formatter. It has **no time dependency**:

- `formatARS(value: number): string` — formats a numeric ARS amount as `$` + localized thousands separators (es-AR). Pure, deterministic, unit-tested via `node --test`.

**Convention for future time-dependent helpers** (none required yet): any date-relative pure function will take `today: Date` as an explicit parameter (e.g. future `buildOrderSummary(items, today)` / order-date formatting) so it is testable without `Date.now()`. This increment introduces none because no screen shows dates.

**Non-pure (explicitly deferred):** data fetching, DB access, WhatsApp link construction, Cloudinary uploads — belong to `services/`/`hooks/` in later specs (RF-012, RF-020).

---

## 5. Server/Client Boundary

- **Server components:** `app/layout.tsx` (the **only** place that renders `<main>`), `app/page.tsx`, `app/products/page.tsx`, `app/products/[slug]/page.tsx`, `app/about-us/page.tsx`, and presentational components without state (`navbar` — condensed, JS-free server component with no toggle, `footer`, `hero`, `featured-products`, `product-card`, `product-grid`, `product-filters` — presentation-only, `product-detail`, about-us blocks). Pages must not add a nested `<main>`.
- **Client components (`"use client"`):** `variant-selector.tsx`, `personalization-notes.tsx`, and the `use-variant-selection` hook consumer. Only these ship JS for interactivity (RNF-006).

---

## 6. Testing Strategy

- **Framework:** `node --test` (no extra runner), per RNF-008.
- **Runtime:** Node.js **`>=22.18`** required — the test runs native TypeScript (`./format-ars.ts`) directly, so no `tsc`/transpile step or new dependency is needed. Document via `engines.node` (or a README note); do not add a toolchain dependency.
- **Script:** `"test": "node --test"` in `package.json` (npm — RD2).
- **Unit tests:**
  - `lib/format-ars.test.mjs`: a `.mjs` file (outside TS build type-checking — this avoids the TS5097 explicit-extension error while `next build` still succeeds) that imports the helper via the explicit `./format-ars.ts` extension. Covers `0`, small values, thousands grouping (`$12.500`, `$1.234.567`), and rounding policy (ARS treated as integers).
  - `.mjs` also avoids `MODULE_TYPELESS_PACKAGE_JSON` reparse ambiguity; if Node ever emits that warning it is benign.
- **Manual/route verification (checklist, not automated here):**
  - `/`, `/products`, `/products/<slug>`, `/about-us` return 200.
  - Exactly one navbar + footer and exactly one `<main>` (root layout only, no nested `<main>` in pages); navbar links only implemented routes; Spanish copy; ARS `$`; 360px mobile no overflow; `lang="es-AR"`.
  - Per-route Spanish metadata present; `/products/[slug]` uses `generateMetadata`.
  - `npm run build` + `npm run lint` pass.
- **Not in scope:** integration/e2e for cart/checkout/DB (future specs).

---

## 7. Risks & Notes

- **AGENTS.md edit requires user approval** before coordinator applies it (RD2).
- **Mock data shape** should be a small typed constant in `lib/` or a local mock file; revisit in the cart/checkout spec to align with `Product`/`ProductVariant` models.
- Keep components free of Sequelize/Cloudinary until their respective specs.
- `lib/cloudinary.ts` is a documented future location only — do not create or import `cloudinary` yet.
- **NIT / known issue (outside this increment):** `AGENTS.md` Command `npm exec sequelize-cli db:migrate` references `sequelize-cli` although no `sequelize` dependency is installed yet. This is expected — DB dependencies land with the future DB specs. Fix the dependency (or the command) when those specs arrive; do **not** edit `AGENTS.md` in this increment.
