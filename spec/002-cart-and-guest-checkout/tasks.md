# Tasks — Spec 002 (Cart & Guest Checkout with WhatsApp Handoff)

- **Status:** T00–T10 verified (PASS, 2026-12-16). T11 implemented; real screen-reader QA pending.
- **Instruction:** Tasks are ordered and atomic. Do not tick a box until its "Done when" criteria are met and verified. No task claims implementation before it is done.
- **Decisions:** All product-owner questions are resolved — see `spec.md` §4 (RD13–RD35). Cart state is a per-tab zustand/sessionStorage store (RD21); no shipping amount; optional mock stock; server-authoritative pricing; shared Zod schemas (`zod@^4.6.7`); `WHATSAPP_ORDER_PHONE` env validated lazily (RD31); alias mentioned only; merge only on product + variant + notes; partial-valid cart response (RD25); strip-and-ignore forged fields (RD23); numeric `productId` (RD24); plain no-badge cart link (RD20); admin placeholder only (RD30). Package manager is **npm**; dependencies `zod@^4.6.7` and `zustand@^5.1.0` are already present — **no dependency is installed, upgraded or removed**.
- **Ordering:** T00 → T10 form the completed baseline. T11 is the only RF-025 follow-up.

---

- [x] **T00 — Baseline hygiene (admin placeholder + dependency baseline)**
  - **Covers:** RNF-001, RNF-005 (RD30, RD21, W1)
  - **Do:**
    - Replace `app/admin/page.tsx` with a **valid build-safe placeholder**: a server component (no `"use client"`), Spanish `metadata` (`title`/`description`) with `robots: { index: false, follow: false }`, a heading and a short Spanish note that the admin panel will be available in a future stage. No auth, no data, no links, no admin functionality, no nested `<main>`.
    - Verify `zod@^4.6.7` and `zustand@^5.1.0` are present in `package.json` and `package-lock.json`; do **not** install, upgrade or remove anything.
    - Run `npm run build` to confirm the baseline with the placeholder in place.
  - **Done when:** `/admin` renders HTTP 200 as a server component with Spanish metadata and noindex/nofollow; it has exactly one heading and the short Spanish "future stage" note and nothing else interactive; `package.json`/lock still list both deps unchanged; `npm run build` succeeds; docs/notes state that admin **functionality** remains out of scope and only the placeholder route exists.

- [x] **T01 — Shared Zod schemas + pure cart/pricing logic + unit tests**
  - **Covers:** RF-001, RF-006, RF-010, RF-011, RF-014, RF-015, RF-023, RF-024, RNF-005, RNF-007 (RD18, RD22, RD23, RD24, RD25, RD26, RD27, RD28)
  - **Do:**
    - Add `lib/validation/cart.ts`: schema with numeric `productId`, optional string `variantId`, numeric quantity (type-level; zero, negative and non-integer values are returned as partial-valid line errors by the service per RD25), optional notes; strip unknown fields; export cart limit constants (50 lines, 500 per-line notes, 5,000 total notes). Import only `zod`.
    - Add `lib/validation/checkout.ts`: schema for full name, contact phone (Argentine normalization), address (5–200 chars, fixed Córdoba locality), optional email (≤254), optional delivery notes; export checkout limit constants. Import only `zod`.
    - Add `services/cart-service.ts` with pure normalization, versioned cart read/write, merge by product + variant + notes (RD19), line/order totals, quantity validation, optional-stock validation and partial-valid results against an **injected** catalog; receive `formatARS` and limits as parameters. No runtime project-internal imports (only `zod` and type-only imports).
    - Add `.mjs` unit tests importing the tested `.ts` modules with explicit `.ts` extensions; import `lib/format-ars.ts` directly and pass the real formatter; use a fixture catalog.
  - **Done when:** `npm test` passes; totals are integer ARS and `orderTotal` equals the sum of **valid** lines; merge only for identical product/variant/notes and different notes stay separate; unknown `productId`, unknown/missing `variantId`, invalid quantity and over-stock produce line-scoped Spanish errors; optional stock present blocks over-quantity and absent stock is available; email empty succeeds, invalid/over-254 fails; customer full name over 80 fails; phone over 15 digits fails; delivery notes over 300 fail; address <5/5–200/>200 and fixed locality behave per RD28; forged price/total/stock fields are stripped and never echoed; tested modules import no project-internal runtime module; no new dependency; `tsconfig.json` unchanged.

- [x] **T02 — Optional mock stock + WhatsApp message/phone/link services + tests**
  - **Covers:** RF-016, RF-017, RF-018, RF-023, RNF-004, RNF-007 (RD13, RD15, RD17, RD30, RD31)
  - **Do:**
    - Extend `lib/mock-products.ts` with optional stock on at least one product and one variant; document that absent stock means available and no stock is mutated.
    - Add `services/whatsapp-service.ts`: pure phone normalization (`+54 9`/spaces/dashes), deterministic Spanish message from the stable template (store name, customer/delivery block, items with variant/quantity/notes, ARS total, shipping coordinated in chat, alias mentioned only, no emoji in the template, no alias value), `wa.me` URL building and a message/URL guard that **exports its own** 1,500/2,000 limits. Receive `formatARS` and the destination as parameters; no runtime project-internal imports.
    - Add `lib/whatsapp-config.ts`: pure raw-value resolver (no `process.env` inside); the lazy env read belongs to the route handler.
    - Add `.mjs` tests using an obviously fake destination number; cover missing/invalid config via the resolver without mutating the environment; assert the message template contains no emoji, while user notes may contain emoji and are URL-encoded as-is (not rejected for emoji).
  - **Done when:** stock present/absent behavior is testable; the message is deterministic, uses the injected ARS formatter, follows the stable template, includes the shipping note and alias mention but never an alias value or secret; the template contains no emoji while user notes may contain emoji and are URL-encoded as-is (not rejected for emoji); accents/`$`/newlines/user-emoji are encoded; phone normalization and missing/invalid config results are covered; the message limit is enforced; no real number appears in tests/docs; no network or env mutation; tested modules import no project-internal runtime module.

- [x] **T03 — Zustand cart store (sessionStorage) + navbar cart link**
  - **Covers:** RF-003, RF-007, RF-021, RNF-006, RNF-008 (RD16, RD20, RD21, RD29)
  - **Do:**
    - Add `hooks/use-cart.ts`: a **zustand** store using `persist` middleware backed by `sessionStorage`, **versioned**, storing only `productId`/`variantId`/quantity/notes; add / update-quantity / remove / clear; hydrate after mount. A missing key is a normal empty state with **no notice**; a corrupt/outdated payload yields an empty cart + Spanish notice; unavailable storage degrades to an empty cart.
    - Add a plain "Carrito" link to `components/ui/navbar.tsx` (no item count, no badge, no client JavaScript, keyboard-visible focus).
    - Keep `hooks/use-variant-selection.ts` (still used by the PDP panel).
  - **Done when:** the cart survives reloads and PDP/`/cart`/`/checkout` navigation in the same tab; a fresh tab opened by URL starts empty; duplicating a tab may copy at creation but the tabs never sync; browser session restore may preserve the cart; there is **no** `localStorage` and no storage-event sync; clearing removes stored data; a missing key shows empty with no notice, while a corrupt/outdated payload shows empty + Spanish notice without a crash; only identifiers/quantity/notes are persisted; the "Carrito" link appears on all core routes, works without JS, is keyboard reachable and shows no count/badge; server rendering does not flash a wrong empty/count state.

- [x] **T04 — PDP purchase panel (add to cart)**
  - **Covers:** RF-001, RF-002, RF-021, RNF-003, RNF-008 (M7)
  - **Do:**
    - Add `components/products/product-purchase-panel.tsx` as the single client owner of selected variant (via `use-variant-selection`), quantity and notes for the PDP. It renders the controlled `VariantSelector` and `PersonalizationNotes` plus the quantity control and add-to-cart action.
    - Convert `variant-selector.tsx` and `personalization-notes.tsx` to controlled components (value + change callback).
    - In `product-detail.tsx`, **remove the standalone renders** of `VariantSelector` and `PersonalizationNotes` (and the disabled "Comprar" button) and render `ProductPurchasePanel`, preserving the existing two-column layout. Do not mark `use-variant-selection` orphaned.
    - Default quantity `1`, prevent below `1`, require a variant where applicable, show a Spanish success confirmation without navigating away, and add via the zustand store; never send price, total or stock.
  - **Done when:** add-to-cart is enabled and works for products with and without variants; the selected variant and current notes are used (no stale state); identical product/variant/notes merge and different notes create separate lines; confirmation is Spanish and the cart entry point is reachable; quantity cannot go below `1`; `product-detail.tsx` renders the variant selector and notes exactly once (inside the panel) and keeps the two-column layout; `use-variant-selection` is still used; controls have Spanish accessible names; no client price is sent or shown as authoritative.

- [x] **T05 — Cart validation API**
  - **Covers:** RF-006, RF-014, RF-015, RF-020, RF-023, RNF-004, RNF-009 (RD23, RD25, RD26, RD32, RD35)
  - **Do:**
    - Add `app/api/cart/validate/route.ts` as a stateless POST handler; parse with the shared cart schema and call `services/cart-service.ts`, injecting the mock catalog, `formatARS` and the validation-module limits.
    - Return **200** for any syntactically valid request with per-line `valid` flags, priced valid lines, `orderTotal` = sum of valid lines and `hasInvalidLines`; invalid lines carry line-scoped Spanish errors.
    - Return `400` for malformed JSON or schema-invalid bodies (including empty cart); strip and ignore forged price/total/stock fields; enforce a **50 KB** request-body cap; handle unexpected failures safely with no stack traces/secrets.
    - Ensure the handler is request-time, reads no env at module scope, and does **not** export `dynamic`, `dynamicParams`, `revalidate`, `fetchCache`, or `runtime`.
  - **Done when:** **HTTP/route verification (not `node --test`):** a valid cart returns `200` with server lines and a total; a forged price/total/stock field is stripped, not echoed, leaves totals unchanged and still returns `200`; unknown product, unknown/missing variant, invalid quantity and over-stock appear as line-scoped Spanish errors inside a `200` partial-valid response; **cart-stage size violations (over 50 lines, over 500 per-line notes, over 5,000 total notes)** return schema-level `400` with structured Spanish errors; malformed JSON/schema and empty cart return `400`; an oversized body is rejected safely; no stack traces/secrets; the route exports none of the forbidden route-segment configs.

- [x] **T06 — Cart route + cart components**
  - **Covers:** RF-004, RF-005, RF-006, RF-008, RF-021, RF-022, RNF-002, RNF-003, RNF-006, RNF-008, RNF-009 (RD25, RD35)
  - **Do:**
    - Add `app/cart/page.tsx` (server shell, Spanish metadata, no nested `<main>`) composed of `components/cart/cart-view.tsx`, `cart-line.tsx`, `cart-totals.tsx`, `cart-empty-state.tsx` and `clear-cart-confirmation.tsx`; export no forbidden route-segment config.
    - Read the cart from the zustand store, fetch `/api/cart/validate` on mount and after quantity/remove changes, and re-fetch on visibility/focus (React Activity can preserve state). Render pending, success, error, empty and invalid-line states without inventing totals.
    - Implement increase/decrease, remove, two-step inline clear confirmation, empty-state link to `/products`, checkout CTA, and a link back to the catalog.
    - Use the shared ARS formatter; no pricing logic in components.
  - **Done when:** `/cart` returns 200; when the local cart is empty, `CartView` skips `POST /api/cart/validate` and renders the local Spanish empty state directly; lines show name/variant/quantity/read-only notes/unit price/line total; totals come only from the server response and exclude invalid lines; a schema-level `400` returned for cart-stage size limits is shown as a structured Spanish error (not treated as partial-valid); pending and error states preserve the cart and offer retry; invalid lines are flagged, excluded from the total and block checkout; quantity cannot go below `1`; clear requires confirmation; re-fetch happens on visibility/focus; every control has a Spanish accessible name tied to its product; no overflow at ~360px; no nested `<main>`; Spanish metadata and noindex/nofollow are present; no forbidden route-segment export.

- [x] **T07 — Checkout route + form + review + handoff shell (local validation only)**
  - **Covers:** RF-009, RF-010, RF-011, RF-012, RF-013, RF-021, RF-022, RNF-002, RNF-003, RNF-006, RNF-008, RNF-009 (RD27, RD28, RD35)
  - **Do:**
    - Add `app/checkout/page.tsx` (server shell, Spanish metadata, no nested `<main>`) composed of `components/checkout/checkout-view.tsx`, `checkout-form.tsx`, `checkout-order-review.tsx` and a `checkout-handoff.tsx` **shell** (markup/state only, not yet wired to submission); add `hooks/use-checkout.ts` for form/validation lifecycle. Export no forbidden route-segment config.
    - Collect full name, contact phone, Córdoba delivery address (5–200, locality fixed), optional email (≤254) and optional delivery notes; state home delivery only, no pickup; show a compact read-only review whose item total comes from the existing `/api/cart/validate` response (no shipping amount) and a link back to `/cart`.
    - Apply the shared checkout schema with Spanish field errors, trim values, optional email rules, focus/error-summary behavior, pending state and duplicate-submit prevention; preserve form/cart data on failure. No quantity/notes editing here.
  - **Done when:** `/checkout` returns 200; when the local cart is empty, `CheckoutView` skips `POST /api/cart/validate` and renders the local Spanish empty state directly; an empty/invalid cart shows the Spanish explanation and no usable submit; required fields and optional email behave per RF-010/RF-011 (empty email succeeds, invalid/over-254 email errors; full name over 80, phone over 15 digits, delivery notes over 300 error); phone formats normalize; address enforces 5–200 + fixed Córdoba and copy states Córdoba home delivery only; the review is read-only and uses the server-derived cart total; pending/error states preserve input; the handoff component exists as a non-submitting shell; responsive at ~360px; labels/errors are accessible; no nested `<main>`; Spanish metadata + noindex/nofollow; no forbidden route-segment export.

- [x] **T08 — Checkout API + WhatsApp handoff wiring + `.env.example`**
  - **Covers:** RF-012, RF-014, RF-015, RF-017, RF-018, RF-019, RF-020, RNF-004, RNF-006, RNF-009 (RD13, RD17, RD23, RD26, RD31, RD32, RD34, RD35)
  - **Do:**
    - Add `app/api/checkout/route.ts`: re-validate cart and customer with the shared schemas/services (injecting catalog, `formatARS`, limits), resolve the server-only `WHATSAPP_ORDER_PHONE` **lazily**, build the deterministic Spanish message and `wa.me` URL via `whatsapp-service`, and return the authoritative summary + normalized customer data + link.
    - Return `400` with structured Spanish errors whenever any line or customer field is invalid (no summary/link); `503` controlled Spanish error with no fallback when the env is missing/invalid; safe generic `500` otherwise; enforce the 50 KB body cap; strip forged fields; export no forbidden route-segment config.
    - Wire `components/checkout/checkout-handoff.tsx` to show the summary and a WhatsApp action (`rel="noopener noreferrer"`); do not clear the cart, do not claim an order was placed, and never include the alias value.
    - Create `.env.example` with only a clearly fake `WHATSAPP_ORDER_PHONE` placeholder and add a `!.env.example` exception to `.gitignore`; do not create or commit `.env.local` or the real number.
  - **Done when:** a valid checkout returns the same authoritative totals as `/api/cart/validate` and a working link; a forged client price/total/stock is stripped/ignored and cannot change totals; any invalid line or customer field returns `400` with Spanish errors and no link; missing/invalid env yields a controlled `503` with no link/fallback; the message follows the stable template (items, variants, quantities, notes, total, customer/delivery block, shipping coordination, alias mention only, no alias value, no template emoji) and encodes accents/`$`/newlines and user emoji as-is; the fake test number is used only in tests; the handoff summary is visible, the cart remains intact, no order/confirmation is claimed and the link uses `rel="noopener noreferrer"`; if the WhatsApp link cannot be opened, the summary remains rendered and a Spanish fallback/retry message is shown (RF-019); `.env.example` is tracked via `!.env.example` and `.env.local` remains ignored; oversized bodies are rejected safely; no forbidden route-segment export.

- [x] **T09 — Metadata, noindex, accessibility and responsive polish**
  - **Covers:** RF-021, RF-022, RF-023, RNF-002, RNF-003 (RD33)
  - **Do:**
    - Verify/complete Spanish `title`/`description` and `robots: { index: false, follow: false }` on `/cart` and `/checkout`; keep `lang="es-AR"` and a single root `<main>`.
    - Audit labels, helper/error association, live regions, focus movement to the error summary/first error, logical headings and keyboard reachability on both screens.
    - Ensure primary controls have ≥44px targets and no horizontal overflow at ~360px; remove any dead/duplicate controls; reuse existing tokens and layout conventions.
  - **Done when:** both routes expose Spanish metadata and `robots: { index: false, follow: false }`; no nested `<main>`; all inputs/quantity/remove/clear/buttons have programmatic Spanish names; errors are announced and focus is managed; keyboard-only use completes add → cart → checkout; 360px layout has no overflow and controls are comfortably tappable; visual language matches the storefront; no dead controls remain.

- [x] **T10 — Docs, MEMORY, and full verification**
  - **Covers:** RNF-001, RNF-002, RNF-004, RNF-005, RNF-007 (all FRs verified end-to-end)
  - **Do:**
    - Update `docs/planned-routes.md`: mark `/cart`, `/checkout`, `/api/cart/validate` and `/api/checkout` implemented; note `/admin` is a placeholder only; keep DB/Cloudinary as future.
    - Update `MEMORY.md` with current status, files touched and the RD13–RD35 decisions.
    - Run `npm run build`, `npm run lint`, `npx tsc --noEmit` and `npm test`; then verify the browser journeys below.
  - **Done when:** build, lint, type-check and tests pass; runtime dependencies are exactly `next`, `react`, `react-dom`, `zod@^4.6.7` and `zustand@^5.1.0`, with no install/removal and `tsconfig.json` unchanged; `.env.example` is tracked via `!.env.example` and no `.env.local`/secret is committed. Route handlers and pages are verified via HTTP/browser checks, not `node --test`. Browser verification confirms:
    - Empty cart on `/cart` and on direct `/checkout`; after clearing, both recover to the empty state; a missing sessionStorage key shows empty with no notice, a corrupt/outdated one shows empty + notice.
    - Add from PDP, merge identical product/variant/notes, separate lines for different notes; product names and variant labels come from the catalog unchanged.
    - sessionStorage survives reload and same-tab navigation; a fresh tab starts empty; duplicate tabs never sync; browser session restore may preserve the cart; no cross-tab sync.
    - Totals on `/cart` and checkout come from the server; a forged price sent to either API is stripped/ignored and never echoed.
    - Unknown product, unknown/missing variant and over-stock each show the Spanish line error; **invalid lines are excluded from the total while the rest of the cart is still reported**, and checkout is blocked while any line is invalid.
    - Checkout succeeds with email present and absent; invalid/over-254 email errors; address 5–200 + fixed Córdoba enforced.
    - Missing/invalid `WHATSAPP_ORDER_PHONE` shows the controlled Spanish 503 and no link; a valid fake env produces the expected message.
    - WhatsApp message content/link: stable template with items, variants, quantities, notes, total, customer data, no alias value, shipping note, correct encoding; `rel="noopener noreferrer"`; cart is not cleared and no order is claimed; **re-submitting the same cart yields an equivalent message**; **if the WhatsApp link cannot be opened, the summary remains rendered and a Spanish fallback/retry message is shown (RF-019)**.
    - Navbar "Carrito" link works on every core route without JS and shows no count/badge; keyboard/a11y paths work; no dead controls; no overflow at 360px; both transactional routes are Spanish and noindex; `/admin` is the build-safe placeholder.

---

## RF-025 follow-up

- [ ] **T11 — Implement and verify PDP add-to-cart feedback (RF-025; preserve RF-002).** Follow `plan.md` §9. Change only `components/products/product-purchase-panel.tsx` (validation, existing Zustand lock, independent timers and cleanup) and `components/ui/buttons/button-primary.tsx` (centered spinner, accessible name, log/import cleanup). Leave `Loader` and both stores unchanged.
  - **Done when — browser:** On desktop and at 360 px, invalid attempts start neither timer nor mutation. With mouse and keyboard, confirm one add per valid activation, a centered spinner and disabled button for 500 ms, no queued duplicates, then the original label and normal availability. Check quantity, variant and notes in the cart.
  - **Timing and errors:** Add again after 500 ms but before 3,000 ms. Verify the second confirmation survives the first deadline and lasts 3,000 ms from the second success. Exercise a cart rejection and a simulated exception: Spanish error, no stale success, normal button state after 500 ms. Navigate away during each timer window; verify both timers are cleared and another PDP inherits no lock or confirmation.
  - **Accessible announcements:** With a screen reader, add the same product twice, the second time after unlock but before the first confirmation expires. Verify the identical Spanish success message is announced exactly twice, once per successful add.
  - **Checkout regression:** Verify `ButtonPrimary` keeps “Revisar pedido” as its visible and accessible name, is disabled during refresh and available afterward, and never shows the PDP spinner. Submit valid guest details and confirm one activation advances to order review exactly once.
  - **Regression checks:** Confirm no debug output, unexpected console errors or new network requests. Run `npm test`, `npx next typegen`, `npx tsc --noEmit`, `npm run lint` and `npm run build` (isolate the build if a dev server is active). Record results before marking complete.

  - **2026-12-22 verification:** `npm test` 103/103; Next typegen, tsc, lint and isolated production build (25/25) passed. Chrome 1280/360 px: 501-character notes blocked timers and mutation; rapid clicks produced one add per unlock (L ×2, notes QA), centered spinner, no overflow or add requests. Mouse and Enter also verified at 360 px. DOM unlock ~496–501 ms; repeated success lasted ~3002–3004 ms from second insertion. Injected invalid line and exception produced Spanish errors without success and unlocked. PDP navigation at 40/650 ms cleared outstanding timers; destination enabled and blank. No unexpected console output.
  - **QA:** Two identical additions 1.1 s apart produced exactly two identical DOM insertions in the atomic polite region. Chrome accessibility tree retained the button name. No real screen-reader output available; verify two spoken announcements before checking T11. Guest checkout: held validation on focus; “Revisar pedido” disabled then enabled without spinner, one submit without email reached one review ($37.800). No checkout POST or WhatsApp action.

  - **2026-12-22 QA correction (§9):** The panel displays only its own synchronous add result, without clearing shared notices. Chrome with 50 lines: Remera rejected → client navigation during lock → Buzo enabled with empty feedback → own 50-line rejection → existing S/QA0 line merged twice (1→3 despite duplicate click). DOM unlock 497–513 ms; repeated confirmation expired after 3001 ms. 501 characters blocked loading. No add requests or console errors. Guest refresh disabled/re-enabled “Revisar pedido” without spinner; one submit reached review, only cart validation requests (200). Tests 103/103, typegen, tsc, lint and isolated build 25/25 passed. Real screen-reader check still pending.

## Requirement → Task Mapping

| Requirement | Tasks |
|---|---|
| RF-001 | T01, T04 |
| RF-002 | T04 |
| RF-003 | T03 |
| RF-004 | T06 |
| RF-005 | T06 |
| RF-006 | T01, T05, T06 |
| RF-007 | T03 |
| RF-008 | T06 |
| RF-009 | T07 |
| RF-010 | T01, T07 |
| RF-011 | T01, T07 |
| RF-012 | T07, T08 |
| RF-013 | T07 |
| RF-014 | T01, T05, T08 |
| RF-015 | T01, T05, T08 |
| RF-016 | T02 |
| RF-017 | T02, T08 |
| RF-018 | T02, T08 |
| RF-019 | T08 |
| RF-020 | T05, T08 |
| RF-021 | T03, T04, T06, T07, T09 |
| RF-022 | T06, T07, T09 |
| RF-023 | T01, T02, T05, T06, T09 |
| RF-024 | T01, T02 |
| RF-025 | T11 |
| RNF-001 | T00, T10 |
| RNF-002 | T06, T07, T09, T10 |
| RNF-003 | T04, T06, T07, T09 |
| RNF-004 | T02, T05, T08, T10 |
| RNF-005 | T00, T01, T10 |
| RNF-006 | T03, T06, T07, T08 |
| RNF-007 | T01, T02, T10 |
| RNF-008 | T03, T04, T06, T07, T08 |
| RNF-009 | T05, T06, T07, T08 |
