# Tasks — Spec 001 (Project Structure & Core Screens)

- **Status:** Ready for QA review
- **Instruction:** Tasks are ordered and atomic. Do not tick a box until its "Done when" criteria are met and verified. No task claims implementation before it's done.
- **Decisions:** All open questions resolved — see `spec.md` §4 (RD1–RD10). Home is `/`; components are file-per-component; scope is front-end only; package manager is **npm**; routes `/`, `/products`, `/products/[slug]`, `/about-us`; `lang="es-AR"`; navbar omits unimplemented links; Cloudinary home is `lib/cloudinary.ts`.

---

- [x] **T01 — Documentation, AGENTS.md change, and directory skeleton**
  - **Covers:** RF-001, RF-012, RF-014, RF-015, RF-016, RF-020, RNF-005, RD2
  - **Do:**
    - **AGENTS.md (approval-gated):** prepare the exact one-line diff replacing `- **Package Manager:** \`pnpm\`` with `- **Package Manager:** \`npm\`` in the "Tech Stack & Environment" section, and present it to the user for approval (do not commit without approval).
    - Create `docs/planned-routes.md` (the concrete location for the RF-016 planned-routes note) and `components/`, `hooks/`, `services/`, `lib/`, `models/`, `migrations/`, `seeders/` with `.gitkeep` placeholders.
    - Add a short doc note documenting: services purpose (RF-012), persistence targets (Product/ProductVariant/Order/OrderItem), Cloudinary config home `lib/cloudinary.ts` (RD9), planned placeholder routes (`/cart`, `/checkout`, `/admin`, `/api/*`), the server-side pricing/stock rule (RF-020), the no-secrets rule (RNF-005), and the Node `>=22.18` runtime requirement (RNF-008).
  - **Done when:** AGENTS.md one-line diff is presented and approved (or explicitly deferred); `docs/planned-routes.md` exists; all directories exist visibly; scope note covers every listed item; **no** `sequelize`/`pg`/`cloudinary` dependency added; no model/migration/upload code; no secrets committed.

- [x] **T02 — ARS currency formatter (pure) + unit test**
  - **Covers:** RF-013, RF-018, RNF-008
  - **Do:** Add `lib/format-ars.ts` with `formatARS(value: number): string` (e.g. `12500 → "$12.500"`), and `lib/format-ars.test.mjs` (a `.mjs` file importing `./format-ars.ts` via explicit extension) using `node --test`. Add `"test": "node --test"` script. Document the Node `>=22.18` runtime requirement (e.g. `engines.node` / repo note); add no new dependency and do not change `tsconfig.json`.
  - **Done when:** `npm test` passes for `0`, small value, thousands grouping (`$12.500`, `$1.234.567`); ARS integer rounding policy documented; helper is the sole formatting source; test is `.mjs` (avoids TS5097 and `MODULE_TYPELESS_PACKAGE_JSON` ambiguity); Node `>=22.18` documented.

- [x] **T03 — Dashboard components + root layout shell**
  - **Covers:** RF-006, RF-007, RF-010, RF-017, RF-019, RNF-002, RNF-004, RNF-006
  - **Do:** Build `components/dashboard/navbar.tsx` (condensed, JS-free server component — no hamburger toggle, no client JS), `footer.tsx`, `hero.tsx`, `featured-products.tsx` (presentational, Spanish copy, kebab-case files). Navbar links only `/`, `/products`, `/about-us` (no cart/checkout/admin links). Update `app/layout.tsx`: `lang="es-AR"`, Spanish `metadata`, wrap children with `<Navbar/>`, the single `<main>`, `<Footer/>`.
  - **Done when:** Every core route renders exactly one navbar + footer; only `app/layout.tsx` renders `<main>` (pages add none); `lang="es-AR"` + Spanish title/description set; navbar has no links to unimplemented routes and no toggle/JS; components contain no fetching/business logic; semantic landmarks + labeled links present; imports use `@/`.

- [x] **T04 — Home screen at `/`**
  - **Covers:** RF-002, RF-017, RNF-003, RNF-006
  - **Do:** Replace default `app/page.tsx` with a server component composing `Hero` + `FeaturedProducts` (static/mock data). Remove "Create Next App" content. Do not add a nested `<main>` (root layout owns it).
  - **Done when:** `/` renders navbar + hero + featured products + footer; all copy in Spanish; responsive at ~360px; no leftover template text; no nested `<main>` in the page.

- [x] **T05 — Products presentational components**
  - **Covers:** RF-008, RF-010, RF-017, RF-018, RF-019
  - **Do:** Build `components/products/product-card.tsx` (uses `formatARS`), `product-grid.tsx`, `product-filters.tsx` (presentation-only — static UI, no filtering logic, no `use-product-filters` hook), `product-detail.tsx`; add client components `variant-selector.tsx` and `personalization-notes.tsx` (`"use client"`, labeled controls, Spanish copy).
  - **Done when:** Components are presentation-only (data via props); prices render via `formatARS` only; filters are static/presentation-only; labels/`alt` text in Spanish; no DB/fetch inside components.

- [x] **T06 — Variant-selection hook**
  - **Covers:** RF-011, RF-010
  - **Do:** Add `hooks/use-variant-selection.ts` for client-side selected-variant state; wire `variant-selector.tsx` to it.
  - **Done when:** Selecting a variant updates visible selection through the hook; hook holds no JSX; naming is English and descriptive.

- [x] **T07 — Products catalog route (PLP) at `/products`**
  - **Covers:** RF-003, RF-017, RF-019, RNF-004, RNF-006
  - **Do:** Create `app/products/page.tsx` (server component) with mock product data, category groups (Textiles, Drinkware/Objects, Stationery/Planners, Stickers), a presentation-only filters region (static UI, no filtering logic), and `product-grid`. Export Spanish `metadata` (title/description). Do not add a nested `<main>`.
  - **Done when:** `/products` returns 200; card shows name, `$` price, link to `/products/[slug]`; filters present but presentation-only; Spanish copy; mock source documented; Spanish `metadata` exported; no nested `<main>`; grid uses 2 columns on small screens and 3 columns on desktop monitors (RNF-003).

- [x] **T08 — Product detail route (PDP) at `/products/[slug]`**
  - **Covers:** RF-004, RF-017, RF-019, RNF-004, RNF-006
  - **Do:** Create `app/products/[slug]/page.tsx` using `product-detail` + variant selector + personalization field; mock lookup by slug. Export `generateMetadata` producing Spanish per-product title/description. Do not add a nested `<main>`.
  - **Done when:** `/products/<slug>` renders title, description, ARS price, variant selector (when variants exist), empty personalization field; selection interaction works; no order submission; Spanish copy; `generateMetadata` yields Spanish per-product metadata; no nested `<main>`.

- [x] **T09 — About-us module + route at `/about-us`**
  - **Covers:** RF-005, RF-009, RF-017, RF-019, RF-021, RNF-004
  - **Do:** Build `components/about-us/brand-story.tsx`, `process-sublimation.tsx`, `process-stickers.tsx`, `delivery-whatsapp.tsx`; compose in `app/about-us/page.tsx` and export Spanish `metadata`. Do not add a nested `<main>`.
  - **Done when:** `/about-us` returns 200; includes brand story, sublimation + sticker process, Córdoba home-delivery + WhatsApp/alias closure; states no pickup; Spanish copy; Spanish `metadata` exported; presentation-only components; no nested `<main>`.

- [x] **T10 — Verification pass (build, lint, tests, routes, a11y/responsive)**
  - **Covers:** RNF-001, RNF-002, RNF-003, RNF-004, RNF-007
  - **Do:** Run `npm run build`, `npm run lint`, `npm test`; manually visit `/`, `/products`, `/products/<slug>`, `/about-us`.
  - **Done when:** Build + lint + tests pass; all core routes 200 with one navbar/footer and exactly one `<main>`; navbar links only to implemented routes; Spanish copy; `lang="es-AR"`; ARS `$` formatting; no overflow at ~360px; semantic landmarks + labels confirmed; imports use `@/`.
  - **Metadata verification:** confirm each route emits Spanish metadata — `/products` (static `metadata`), `/products/<slug>` (`generateMetadata`, per-product), `/about-us` (static `metadata`) — and the root layout defines the Spanish site title/description (RNF-004).
