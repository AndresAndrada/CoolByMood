# Implementation Plan — Spec 002 (Cart & Guest Checkout with WhatsApp Handoff)

- **Status:** T00–T10 verified; RF-025 approved for implementation (T11 pending).
- **Source:** `spec/002-cart-and-guest-checkout/spec.md`
- **Approach:** A small vertical slice over the existing mock catalog: add-to-cart on the PDP, a tab-scoped zustand cart, a guest checkout form, and a server-validated WhatsApp handoff. No database, no order persistence, no payment gateway.
- **Package manager:** `npm` (commands are `npm run ...`; **no dependency install, upgrade or removal**).

---

## 0. Resolved Decisions (binding)

All product-owner questions are resolved (see `spec.md` §4). Summary:

- **RD13** WhatsApp destination is the server-only `WHATSAPP_ORDER_PHONE` variable (E.164 digits), supplied out-of-band; never hardcoded; missing/invalid gives a controlled Spanish **503** error and no link (RD31).
- **RD14** No shipping amount is added to totals; the WhatsApp message says shipping is coordinated in the chat.
- **RD15** The mock catalog gains optional stock at product and/or variant level; present stock blocks over-quantity, absent stock means available.
- **RD16/RD29** The cart lives in **`sessionStorage`**, is versioned and per-tab; it survives reloads/navigation in the tab and is lost when the tab/browser session ends. A fresh tab opens empty; duplicating a tab may copy at creation but never syncs; browser session restore may preserve it. Missing data = normal empty state; corrupt/outdated data = empty cart + Spanish notice.
- **RD17** The message only says payment is coordinated via alias in the chat; the alias value is never included.
- **RD18** Shared validation uses the already-present `zod@^4.6.7`.
- **RD19** Lines merge only when product, variant and notes all match; different notes stay as separate lines.
- **RD20** The cart entry point is a plain "Carrito" link with **no count/badge**.
- **RD21** **Zustand `^5.1.0`** (`persist` + `sessionStorage`, versioned) is the approved cart-state library; no install/removal.
- **RD22** Unit-tested modules have **no runtime project-internal imports** (only `zod` + type-only); catalog, `formatARS` and limit constants are injected; `.mjs` tests import `.ts` with explicit extensions; no `tsconfig.json` change.
- **RD23** Forged price/total/stock fields are **stripped and ignored**, never echoed, cannot change totals.
- **RD24** Cart line identifier is numeric `productId` + optional string `variantId`.
- **RD25** `/api/cart/validate` returns **200** for syntactically valid requests with per-line `valid` flags, priced valid lines, `orderTotal` = sum of valid lines, and `hasInvalidLines`; checkout rejects any invalid line/field with `400`.
- **RD26** Cart-stage guard: **50 lines max**, per-line notes **500** chars, total notes **5,000** chars; checkout message guard: body **1,500** chars or encoded URL **2,000** chars; over-limit is rejected, never truncated.
- **RD27** Email maximum **254** characters.
- **RD28** Locality fixed to "Córdoba"; address trimmed **5–200** chars, non-empty; no format/zone/postal validation.
- **RD30** `app/admin/page.tsx` is a build-safe placeholder only; WhatsApp message uses a stable, emoji-free template.
- **RD31** `WHATSAPP_ORDER_PHONE` is optional business config validated **lazily at handoff** (startup rule applies only to required secrets).
- **RD32** Public POST handlers cap request bodies at **50 KB**.
- **RD33** Robots shape is `{ index: false, follow: false }`.
- **RD34** `.env.example` is tracked via `!.env.example`; `.env.local` stays ignored.
- **RD35** No `dynamic`/`dynamicParams`/`revalidate`/`fetchCache`/`runtime` exports on the four routes; cart re-fetches on visibility/focus.

Also binding from Spec 001/002: server-authoritative pricing (RD4), mock catalog source (RD5), `/cart` and `/checkout` routes (RD7), plain cart link in the shared navigation (RD10/RD20), server components by default (RD11), client-side non-authoritative cart (RD12).

---

## 1. Design Decisions (with discarded alternatives)

| # | Decision | Rationale | Discarded alternative (why not) |
|---|----------|-----------|----------------------------------|
| D1 | **Zustand store with `persist` middleware over `sessionStorage`**, versioned, read/hydrate after mount | Satisfies RD16/RD21: same-tab reload/navigation persistence without a server cart; versioned store gives controlled corrupt/outdated handling. | `localStorage` (shared across tabs, contradicted RD16); server cookie/session (no auth; deferred); in-memory only (lost on reload); hand-rolled context reducer (more code, no persistence helper). |
| D2 | **Single client purchase panel** on the PDP owns variant, quantity and notes | Prevents stale/duplicated selection state and gives one add-to-cart path (RF-002). | Independent client state in `variant-selector` and `personalization-notes` (add action cannot reliably read both); server component holding form state (not possible). |
| D3 | **Server validation endpoint(s)** backed by one shared cart service | One authoritative pricing/validation path feeds both the cart display and checkout handoff (RF-006/RF-014), preventing disagreement. | Client-computed totals (violates RD4); duplicated pricing rules (drift); price snapshots (stale/forgeable). |
| D4 | **Zod schemas in `lib/validation/`**, shared by client and server | Approved dependency, single source of truth, testable in isolation (RD18/RF-011/RF-024). | Hand-written duplicate validators (drift); a new validation library (violates RNF-005); schema definitions inside route handlers (not reusable). |
| D5 | **Stateless route handlers** for cart validation and checkout | Explicit JSON contract, easy to inspect and verify; no server session or persistence needed. | Server Actions (less obvious HTTP contract for QA); one combined endpoint (cart page would receive unnecessary checkout fields). |
| D6 | **No cart count in the navbar**; plain "Carrito" link | Keeps the navbar JavaScript-free, SSR-safe and no-JS reachable (RF-007); avoids a hydration flash. Retained per RD20. | Client badge with item count (requires JS, risks hydration/SSR mismatch; not needed for the MVP). |
| D7 | **Inline two-step clear confirmation** | No extra dependency, keyboard-accessible, preserves the visual language. | Modal library (new dependency); `window.confirm` (blocking, not styleable); immediate clear (no confirmation per RF-005). |
| D8 | **Deterministic pure message builder** + separate URL builder that exports its own limits | Message/link can be unit-tested with a fake number and no environment mutation (RF-017/RF-018/RF-024/RD22). | Building the string inside the route handler (untestable); reading env inside the builder (impure). |
| D9 | **Lazy environment validation at request time** via a small config resolver | `next build` succeeds without the real number; missing/invalid config fails only the handoff with a Spanish 503 (RD13/RD31/RNF-004). | Eager module-top-level throw (breaks build/start without the secret); fallback number (violates RD13); reading env in a page. |
| D10 | **No order persistence**; cart is not cleared automatically | Matches the increment scope; the WhatsApp handoff is not an order (A8/RD5); AGENTS rule 5 is not triggered. | Creating an order row or clearing the cart on handoff (implies persistence the MVP does not have). |
| D11 | **Partial-valid cart response (200)** with `valid` flags, priced valid lines, `hasInvalidLines` and line-scoped Spanish errors | Lets the cart render the whole state and per-line errors without a second round-trip (RD25/M1). | All-or-nothing `400` (hides the rest of the cart; forces client-side correction loops). |
| D12 | **Strip-and-ignore forged fields** (Zod default strip) | Client-sent price/total/stock never reaches the domain and is never echoed (RD23/M4). | `.passthrough()` or `.strict()` reject-all (either leaks fields or rejects harmless extras). |
| D13 | **Dependency injection for unit-tested modules** — catalog, `formatARS`, limit constants passed as parameters | Keeps tested modules free of project-internal runtime imports so `.mjs` tests import them directly with explicit `.ts` (RD22/M2). | Importing `@/lib/mock-products` or `@/lib/format-ars` inside services (introduces alias/runtime coupling that breaks direct `.mjs` import without `tsconfig` paths). |
| D14 | **Numeric `productId` + optional `variantId`** across lines/schemas/services/errors | Matches the actual catalog `Product.id` (`number`) and avoids slug/string ambiguity (RD24/M5). | Slug-based lines (breaks when slugs change; conflates display and identity). |
| D15 | **Build-safe admin placeholder** (server component, Spanish metadata with noindex, heading + short Spanish note) | Keeps `app/admin/page.tsx` from failing the build while deferring real admin work (RD30/M2). | Deleting the route (loses the documented future entry point); building admin now (out of scope). |
| D16 | **Request-body cap in POST handlers** (50 KB) | Rejects oversized payloads before parsing/processing (RD32). | Trusting content-length/in-memory parsing (risk of large payloads). |

---

## 2. Proposed File Tree (to be created/modified)

```text
.env.example                              # NEW: clearly fake WHATSAPP_ORDER_PHONE placeholder (T08)
.gitignore                                # MODIFY: add "!.env.example" exception (T08)
app/
  admin/
    page.tsx                              # MODIFY: build-safe server-component placeholder + Spanish noindex metadata (T00)
  cart/
    page.tsx                              # NEW: server shell, Spanish metadata, renders CartView (RF-004, RF-022)
  checkout/
    page.tsx                              # NEW: server shell, Spanish metadata, renders CheckoutView (RF-009, RF-022)
  api/
    cart/
      validate/
        route.ts                          # NEW: POST cart validation, partial-valid 200 (RF-014/RF-015, RD25)
    checkout/
      route.ts                            # NEW: POST checkout validation + WhatsApp handoff (RF-014/RF-017/RF-018/RF-019)
  products/[slug]/page.tsx                # KEEP: still passes the product to ProductDetail
components/
  ui/
    navbar.tsx                            # MODIFY: add plain "Carrito" link, no badge (RF-007/RD20)
  products/
    product-detail.tsx                    # MODIFY: remove standalone variant/notes render; render ProductPurchasePanel (RF-002, M7)
    product-purchase-panel.tsx            # NEW: client panel owning variant, quantity, notes, add-to-cart (RF-001/RF-002)
    variant-selector.tsx                  # MODIFY: controlled (value + change callback)
    personalization-notes.tsx             # MODIFY: controlled (value + change callback)
  cart/
    cart-view.tsx                         # NEW: client boundary (zustand hydration, server lookup, states)
    cart-line.tsx                         # NEW: line display + quantity/remove controls
    cart-totals.tsx                       # NEW: server-derived totals display
    cart-empty-state.tsx                  # NEW: Spanish empty state + catalog link
    clear-cart-confirmation.tsx           # NEW: inline two-step clear confirmation
  checkout/
    checkout-view.tsx                     # NEW: client boundary (form + review + states)
    checkout-form.tsx                     # NEW: required/optional fields with Spanish errors
    checkout-order-review.tsx             # NEW: read-only lines + item total
    checkout-handoff.tsx                  # NEW: shell in T07, wired to API in T08
hooks/
  use-cart.ts                             # NEW: zustand store (persist/sessionStorage, versioned) + actions
  use-variant-selection.ts                # KEEP: still used by ProductPurchasePanel (do not mark orphaned)
  use-checkout.ts                         # NEW: form state, validation and submit lifecycle
services/
  cart-service.ts                         # NEW: pure cart/pricing/stock logic; catalog, formatARS, limits injected
  whatsapp-service.ts                     # NEW: pure message builder, phone normalization, wa.me URL builder + its own limits
  cart-service.test.mjs                   # NEW: node --test
  whatsapp-service.test.mjs               # NEW: node --test
lib/
  validation/
    cart.ts                               # NEW: shared Zod cart schemas + cart limit constants (no price/stock fields)
    checkout.ts                           # NEW: shared Zod checkout schemas + checkout limits (email 254, address 5–200)
  whatsapp-config.ts                      # NEW: pure raw-value resolver for the server env
  mock-products.ts                        # MODIFY: optional stock on products/variants (T02)
  format-ars.ts                           # KEEP: shared ARS formatter (tests import it directly)
  validation/cart.test.mjs                # NEW: node --test
  validation/checkout.test.mjs            # NEW: node --test
  whatsapp-config.test.mjs                # NEW: node --test
docs/
  planned-routes.md                       # MODIFY: mark /cart, /checkout and the two API routes implemented (T10)
MEMORY.md                                 # MODIFY: progress, files touched, decisions (T10)
```

> No database, migration, seeder, Cloudinary, payment or admin **functionality** is added. `package.json`, `package-lock.json` and `tsconfig.json` are **not** changed — `zod@^4.6.7` and `zustand@^5.1.0` are already present. The only config-adjacent changes are the new tracked `.env.example` and the `!.env.example` exception in `.gitignore` (RD34).

---

## 3. Ordered Implementation Steps

Each step maps 1:1 to the numbered task in `tasks.md` and lists the functional requirements it covers. Order removes forward dependencies.

1. **T00 — Baseline hygiene** — Make `app/admin/page.tsx` a valid build-safe placeholder; verify `zod@^4.6.7` and `zustand@^5.1.0` are present in `package.json`/lock (no install/removal); confirm the build.
   → **RNF-001, RNF-005 (RD30, W1)**
2. **T01 — Shared Zod schemas + pure cart/pricing logic + tests** — Add `lib/validation/cart.ts`, `lib/validation/checkout.ts`, `services/cart-service.ts` and their `.mjs` tests. Catalog, `formatARS` and limits injected; no runtime project-internal imports.
   → **RF-001, RF-006, RF-010, RF-011, RF-014, RF-015, RF-023, RF-024, RNF-005, RNF-007 (RD18, RD22, RD23, RD24, RD25, RD26, RD27, RD28)**
3. **T02 — Optional mock stock + WhatsApp services + tests** — Extend `lib/mock-products.ts` with optional stock; add `services/whatsapp-service.ts` (own message/URL limits) and `lib/whatsapp-config.ts`; test with an obviously fake number.
   → **RF-016, RF-017, RF-018, RF-023, RNF-004, RNF-007 (RD13, RD15, RD17, RD30, RD31)**
4. **T03 — Zustand cart store + navbar link** — Add `hooks/use-cart.ts` (persist/sessionStorage, versioned, hydrate-safe, corrupt/outdated handling) and the plain "Carrito" link (no badge).
   → **RF-003, RF-007, RF-021, RNF-006, RNF-008 (RD16, RD20, RD21, RD29)**
5. **T04 — PDP purchase panel** — Add `product-purchase-panel.tsx`; make `variant-selector`/`personalization-notes` controlled; wire quantity, default `1`, notes, variant requirement and add-to-cart; remove standalone renders from `product-detail.tsx` while preserving layout.
   → **RF-001, RF-002, RF-021, RNF-003, RNF-008 (M7)**
6. **T05 — Cart validation API** — Add `app/api/cart/validate/route.ts` with partial-valid `200` semantics, strip-and-ignore forged fields, 50 KB body cap, no forbidden route-segment exports.
   → **RF-006, RF-014, RF-015, RF-020, RF-023, RNF-004, RNF-009 (RD23, RD25, RD26, RD32, RD35)**
7. **T06 — Cart route + components** — Add `app/cart/page.tsx` and `components/cart/*`; read the zustand store, call `/api/cart/validate`, render pending/success/error/empty/invalid-line states, quantity/remove controls and inline clear confirmation.
   → **RF-004, RF-005, RF-006, RF-008, RF-021, RF-022, RNF-002, RNF-003, RNF-006, RNF-008, RNF-009 (RD25, RD35)**
8. **T07 — Checkout route + form + review + handoff shell (local validation only)** — Add `app/checkout/page.tsx`, `checkout-view`, `checkout-form`, `checkout-order-review`, `checkout-handoff.tsx` shell and `hooks/use-checkout.ts`; field validation and review only, no server submission yet.
   → **RF-009, RF-010, RF-011, RF-012, RF-013, RF-021, RF-022, RNF-002, RNF-003, RNF-006, RNF-008, RNF-009 (RD27, RD28, RD35)**
9. **T08 — Checkout API + handoff wiring + `.env.example`** — Add `app/api/checkout/route.ts`; revalidate cart/customer, build the deterministic message/link, resolve `WHATSAPP_ORDER_PHONE` lazily, return summary/link or controlled errors; wire `checkout-handoff.tsx`; create `.env.example` and the `.gitignore` exception.
   → **RF-012, RF-014, RF-015, RF-017, RF-018, RF-019, RF-020, RNF-004, RNF-006, RNF-009 (RD13, RD17, RD23, RD26, RD31, RD32, RD34, RD35)**
10. **T09 — Metadata, noindex, accessibility and responsive polish** — Spanish titles/descriptions and `robots: { index: false, follow: false }`; audit labels, live regions, focus, headings, 44px targets, 360px layout, dead controls.
    → **RF-021, RF-022, RF-023, RNF-002, RNF-003 (RD33)**
11. **T10 — Documentation, MEMORY and full verification** — Update `docs/planned-routes.md` and `MEMORY.md`; run build, lint, type-check and tests; verify all browser journeys and dependency/env tracking.
    → **RNF-001, RNF-002, RNF-004, RNF-005, RNF-007 (all FRs verified end-to-end)**

---

## 4. Pure Functions

All logic below receives every external input as a parameter. None reads `process.env`, the clock, browser storage or project-internal runtime modules. There is no date-dependent behavior in this increment; if a date is ever added to the message, it must be passed in as an explicit `today` parameter rather than read inside the function.

| Function (conceptual) | Inputs | Output / behavior |
|---|---|---|
| `computeLineTotal` | unit price, quantity | Line total for one validated line. |
| `computeOrderTotal` | list of line totals (or valid lines) | Sum used as the authoritative order total (sum of **valid** lines), with ARS integer policy. |
| `normalizeCartLine` / `normalizeCart` | raw line/cart payload, limits | Trimmed `productId`/`variantId`/notes, positive integer quantity; rejects malformed payloads; enforces 50-line / 500-per-line / 5,000-total limits. |
| `mergeCartLines` | existing lines, incoming line | Merges only when product, variant and notes all match (RD19); otherwise appends. |
| `wrapVersionedCart` / `readVersionedCart` | cart, raw stored value | Versioned payload creation and safe parse; missing → normal empty, corrupt/outdated → empty result marker + notice signal. |
| `validateCartAgainstCatalog` | normalized lines, injected catalog | Per-line `valid` flags + line-scoped errors (unknown product/variant, missing variant, invalid quantity, optional stock), unit price, line total, `orderTotal` (valid lines), `hasInvalidLines`. |
| `checkAvailability` | product, optional variant, quantity | Valid when stock is absent; rejects when present and quantity exceeds it (RD15). |
| `validateCheckoutInput` | raw customer fields, injected limits | Shared Zod validation and normalization (trim, optional email ≤254, address 5–200, Argentine phone); returns field errors or normalized values. |
| `normalizePhoneDigits` | raw phone string | International digits only; rejects unusable values. |
| `resolveWhatsAppPhone` | raw env value as a string | Success marker with normalized digits or a configuration-error marker; no fallback (RD13/RD31). |
| `buildOrderMessage` | validated summary, validated customer, injected `formatARS`, injected limits | Deterministic Spanish plain-text message from the stable template: items, notes, total, customer data, shipping note (RD14), alias mention only (RD17); no emoji in the template. |
| `buildWhatsAppUrl` | destination digits, message | URL-encoded `wa.me` link; no whitespace/plus signs in the number; exports its own 1,500/2,000 limits. |
| `fitsMessageGuard` | message and/or resulting URL | Enforces the message/URL length guard before a link is produced. |

**Injection & isolation (RD22):**
- `services/cart-service.ts` receives the catalog, `formatARS` and limit constants as parameters — it does **not** import `@/lib/mock-products`, `@/lib/format-ars` or any project-internal runtime module. Only `zod` and type-only imports are allowed.
- `services/whatsapp-service.ts` receives `formatARS` and the destination/limits as parameters and **exports its own** message/URL limits; same import restrictions.
- `lib/validation/cart.ts` and `lib/validation/checkout.ts` **hold** the limit constants (cart-stage sizes, email 254, address 5–200) and import only `zod`.
- `lib/whatsapp-config.ts` is a pure resolver (raw value in, result out); only the route handler reads `process.env`.
- Route handlers wire the real catalog, `formatARS` and the validation-module constants into the services.
- The ARS formatter remains `lib/format-ars.ts`; tests may import it directly and pass the real function.

---

## 5. Server/Client Boundary

- **Server components (default):** `app/cart/page.tsx` and `app/checkout/page.tsx` are page shells plus metadata; `app/admin/page.tsx` is a build-safe server-component placeholder; `app/products/[slug]/page.tsx` and `product-detail.tsx` remain server-rendered wrappers. They render no authoritative prices for the cart/checkout by themselves.
- **Server-only route handlers:** `app/api/cart/validate/route.ts` and `app/api/checkout/route.ts`. They read the request body (50 KB cap), use the shared services, inject the catalog/`formatARS`/limits, resolve the server-only environment, and return JSON. They never render UI and export no forbidden route-segment config.
- **Client boundaries (`"use client"`):** `ProductPurchasePanel`, the controlled `VariantSelector` and `PersonalizationNotes`, `CartView` and its cart children, `CheckoutView`/`CheckoutForm`/`CheckoutHandoff`, and the `use-cart`/`use-checkout` hooks (the zustand store is client-only). Only these ship interactive JavaScript.
- **Data flow:** the client stores/sends only `productId`/`variantId`, quantities, notes and customer fields → the server route validates and prices against the mock catalog → the client renders the returned lines/total (and, for checkout, the link). No component computes authoritative prices or totals.
- **Storage:** sessionStorage is touched only inside client code after mount; the server renders a neutral shell so there is no hydration mismatch.
- **Environment:** only server code reads `WHATSAPP_ORDER_PHONE`; the browser receives only the generated `wa.me` URL, which inherently contains the destination number.
- **Empty cart short-circuit:** `CartView` and `CheckoutView` skip `POST /api/cart/validate` when the local cart is empty and render the local Spanish empty state directly, avoiding a pointless request.

---

## 6. API Contract (WHAT, not code)

Both endpoints are stateless JSON `POST` handlers. No cookies, no server session, no persistence. Requests may contain `productId`, optional `variantId`, quantities, notes and customer fields only; any price, total or stock value sent by the client is **stripped and ignored** (RD23). Bodies over **50 KB** are rejected safely (RD32). Responses use machine-readable codes (English) plus Spanish user-facing messages. Neither route exports `dynamic`, `dynamicParams`, `revalidate`, `fetchCache`, or `runtime` (RD35).

### `POST /api/cart/validate`

- **Request:** a cart with lines; each line has numeric `productId`, optional string `variantId`, positive integer quantity and optional notes. No price/total/stock fields.
- **Success (200) — partial-valid (RD25):** for any **syntactically valid** request, return `200` with:
  - per-line `valid` flags and line-scoped Spanish errors for invalid lines;
  - priced valid lines (product name, variant label when present, quantity, notes, unit price, line total);
  - `orderTotal` = sum of **valid** line totals, plus the `ARS` currency;
  - `hasInvalidLines` boolean.
  - The `200` partial-valid path applies **only** to catalog/variant/quantity/stock line invalidity; it is **not** used for cart-stage size-limit violations.
- **Malformed request (400):** malformed JSON, schema-invalid body (including empty cart), or **cart-stage size-limit violations** (over 50 lines, over 500 per-line notes, over 5,000 total notes) → safe Spanish client error with structured Spanish errors.
- **Server failure (500):** generic Spanish message, no internal details.
- **Forbidden leakage:** no stack traces, env values, database concepts, forged/echoed fields or internal-only data.

### `POST /api/checkout`

- **Request:** the cart lines plus customer/delivery fields: full name, contact phone, delivery address (locality fixed to Córdoba, address 5–200 chars), optional email (≤254 chars) and optional delivery notes. No price/total/stock fields.
- **Success (200):** the authoritative summary (validated lines, total, `ARS`), the normalized customer/delivery data used, and the `wa.me` URL. The message is built from the validated summary via the stable template; it never includes an alias value and states that shipping is coordinated in the chat.
- **Validation failure (400):** structured Spanish field/line errors whenever **any** line or customer field is invalid; no summary and no link are produced (RD25).
- **Oversized body (400/413):** rejected safely within the 50 KB cap (RD32).
- **Missing/invalid WhatsApp configuration (503):** controlled Spanish error explaining that the handoff cannot be completed right now; no link and no fallback number (RD31).
- **Unexpected failure (500):** generic Spanish message; form and cart remain intact.

### Shared schemas

- `lib/validation/cart.ts` defines the cart line/request schema (numeric `productId`, optional `variantId`, quantity, notes) plus cart limit constants; used by the client hook and both route handlers.
- `lib/validation/checkout.ts` defines customer/delivery validation, including optional email (≤254), Argentine phone normalization, address 5–200 and the fixed Córdoba locality.
- Zod strips unknown fields, so forged price/total/stock are removed before pricing (RD23).
- Client-side validation is convenience; the server re-parses and re-validates with the same schemas before pricing, message building or link creation.

---

## 7. Testing Strategy

- **Runner:** `node --test` via `npm test`; no new framework. Node **>=22.18**.
- **Test files:** `.mjs` files importing TypeScript modules with explicit `.ts` extensions, matching the existing `format-ars.test.mjs` convention; **no `tsconfig.json` change**.
- **No runtime project-internal imports in tested modules (RD22):** `services/cart-service.ts`, `services/whatsapp-service.ts`, `lib/validation/cart.ts`, `lib/validation/checkout.ts` and `lib/whatsapp-config.ts` import only external `zod` and type-only imports. Therefore `.mjs` tests can import each tested module directly. Tests may also import `lib/format-ars.ts` directly and pass the real `formatARS`; they construct a small fixture catalog and pass it, plus the limit constants, as arguments.
- **Pure coverage:** line/order totals (including `orderTotal` = sum of valid lines); cart normalization and versioned read (missing vs corrupt/outdated); merge by product+variant+notes; invalid quantity; unknown `productId`; unknown/missing `variantId`; stock present, absent and exceeded; empty cart; email absent/present/invalid/over-254; address <5/5–200/>200 and fixed locality; customer name over 80; phone normalization and over-15-digits; delivery notes over 300; message content and determinism; absence of alias value; shipping note; URL encoding (accents, `$`, newlines, emoji in user notes); message-length guard (1,500/2,000) and cart-stage limits (50/500/5,000); missing/invalid env resolver; forged price/total/stock fields stripped and never echoed (assert totals unchanged).
- **Isolation:** tests pass a clearly fake WhatsApp number and a fixture catalog as arguments; they do not mutate `process.env`, read `.env.local`, start a server, hit the network, use a database or open a browser.
- **What is not unit-tested here:** route handler wiring, page rendering, the zustand store (client-only) and browser flows. These are verified manually in the final task against the contract above. Route handler wiring and pages are verified via HTTP/browser checks, not `node --test`; `200`/HTTP response assertions belong to T05/T10 verification, not the unit tests.
- **Determinism:** fixed fixture catalog and fixed inputs; no `Date.now()`, random values or locale-dependent surprises beyond the shared ARS helper.

---

## 8. Risks & Notes

- **Zustand + sessionStorage hydration:** the server cannot read the tab store, so `CartView` must render a neutral initial state and hydrate only after mount. Do not render an empty state or totals before hydration; guard storage access (private mode/disabled storage) and degrade to an empty cart with a Spanish notice. A **missing key is a normal empty state with no notice**; only corrupt/outdated payloads show a notice (RD29).
- **No cross-tab sync by design:** two live tabs can diverge; duplicating a tab may copy the cart at creation but never syncs. This is expected per RD16/RD29 and must not be "fixed" with storage-event syncing.
- **React Activity (Cache Components):** Next.js may preserve client state and re-run effects on hidden→visible transitions. The cart must re-fetch authoritative totals on visibility/focus; do not rely solely on mount-time fetch (RD35).
- **Message/size guards (concrete):** reject when the message body exceeds **1,500 characters** or the encoded `wa.me` URL would exceed **2,000 characters**. Cart-stage guard: **50 lines max**, per-line notes **500 characters**, total notes **5,000 characters**; customer name/address **80/200**, phone **15 digits**, delivery notes **300**, email **254**. Over-limit is **rejected with Spanish errors; nothing is truncated** (RD26/RD27). No arbitrary per-product business cap is invented; availability (when defined) is the stock limit.
- **Environment timing:** `WHATSAPP_ORDER_PHONE` is optional business config validated lazily per request. `next build` must succeed without the real value; `.env.local` stays uncommitted; `.env.example` contains only a clearly fake placeholder and is tracked via `!.env.example` (RD31/RD34). Missing/invalid config blocks only the handoff with a 503.
- **Zod v4:** use the installed v4 top-level API with `import { z } from "zod"`; do not import the v3 compatibility path, upgrade to another version, or add another validator. Runtime schemas and type declarations must both work under Node type-stripping tests and `next build`. Approved version wording is `zod@^4.6.7`.
- **No persistence or order creation:** the cart is not cleared after handoff, and no order number/confirmation is shown. This is deliberate (A8); the handoff creates no `Order`, so the `AGENTS.md` persistence rule (rule 5) is not triggered — Spec 003 owns persistence.
- **Next.js 16 Cache Components:** `/cart`, `/checkout`, `/api/cart/validate` and `/api/checkout` must **not** export `dynamic`, `dynamicParams`, `revalidate`, `fetchCache`, or `runtime` (RD35). Keep the pages as static shells; route handlers are request-time and must not read the env at module scope.
- **PDP composition (M7):** `ProductPurchasePanel` renders the controlled `VariantSelector` and `PersonalizationNotes` plus quantity and add-to-cart; `product-detail.tsx` removes the standalone renders of those two pieces and preserves the two-column layout. `use-variant-selection` remains used by the panel — do not mark it orphaned.
- **Admin placeholder:** `app/admin/page.tsx` is a build-safe server component (Spanish metadata with `robots: { index: false, follow: false }`, a heading and a short Spanish note that the panel will be available in a future stage). No auth, data, links, nested `<main>` or admin functionality. Real admin remains out of scope (RD30).
- **No dependency change:** `zod@^4.6.7` and `zustand@^5.1.0` are already present in `package.json`/lock; do not install, upgrade or remove anything. `tsconfig.json` is unchanged (RD21/RD22).
- **Request-body cap:** public POST handlers reject bodies over ~50 KB safely with a Spanish client error (RD32).
- **External link safety:** the WhatsApp action uses `rel="noopener noreferrer"` (RF-019).
- **Copy discipline:** all new customer-facing text, including API error messages and the WhatsApp message, is Spanish (Argentina); code and contracts stay English.

## 9. RF-025 — PDP add-to-cart feedback (T11, approved option A)

- **`components/products/product-purchase-panel.tsx` (RF-025, preserving RF-002):** Check hydration, notes length and the current Zustand loading flag before starting. Acquire the lock immediately through `useUiStore`, schedule its release after 500 ms and call the existing synchronous `addLine` once with the current selection. Ignore repeat activations while locked. Release on the same schedule for success, cart rejection or exception; normal validation still governs availability.
- **Independent confirmation (RF-025):** Keep two timer handles in panel refs. Cancel the previous confirmation on each accepted attempt. On success show the Spanish confirmation immediately for a fresh 3,000 ms; on a cart notice or exception clear success and show the Spanish error in the existing live region. On unmount or product change cancel both timers, clear stale feedback and release the panel's lock. Remove panel debug logging.
- **`components/ui/buttons/button-primary.tsx` (RF-025):** Remove debug logging and unused imports. Center the existing `Loader` without a trailing margin, retain an accessible button name while loading and preserve `disabled || loading` and normal children when idle.
- **Decision:** Immediate release in `finally` can prevent a visible frame; sharing the confirmation timer would block valid repeat purchases for 3 seconds. Neither is used. No delayed cart mutation, new pure or date-dependent logic, dependencies, API calls, or changes to `Loader` or either Zustand store.
- **Verification:** Run the existing `node --test` suite via `npm test` for cart regressions. Check timing, rendering, errors and cleanup in the browser using the T11 criteria; domain tests alone cannot verify a visible spinner.
- **T11 accessibility and shared-button QA:** With a screen reader, verify two identical consecutive successes produce two distinct announcements, one per valid add. In guest checkout, verify `ButtonPrimary` retains the “Revisar pedido” label, follows checkout refresh availability and submits a valid form once for review without inheriting PDP loading state.
