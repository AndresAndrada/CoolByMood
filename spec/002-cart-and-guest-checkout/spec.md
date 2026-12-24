# Spec 002 — Cart & Guest Checkout with WhatsApp Handoff

- **Status:** Ready for QA review
- **Scope:** Shopping cart (add from PDP, review, update quantity, remove, clear), guest checkout form at `/checkout`, server-authoritative validation/pricing over the mock catalog, and the WhatsApp order-summary handoff — all mock-backed, no database.
- **Out of scope for this spec:** PostgreSQL/Sequelize/migrations/seeders, orders API and order persistence, admin panel functionality, Cloudinary, payment gateway/Mercado Pago, user accounts/registration, in-store pickup, shipping-rate calculation, stock mutation/persistence, order history/confirmation screens. Persistence is deferred to **Spec 003**.
- **Builds on:** Spec 001 (project structure & core screens). Cart and checkout were documented there as planned placeholders only (Spec 001 RF-016, RD7).
- **Conventions source:** `docs/constitution.md`, `AGENTS.md`, `docs/planned-routes.md`.
- **Language:** Code, identifiers, contracts, filenames in **English**. Customer-facing UI copy and the WhatsApp order message in **Spanish (Argentina)**.
- **Currency / market:** ARS (`$`), Córdoba, Argentina. Home delivery only, guest checkout (email optional), no Mercado Pago, WhatsApp + payment alias closure.

> This document describes **WHAT** and **WHY** only. No tech-stack implementation, no code, no file-level design. Pure-function details, file paths and the testing layout belong in `plan.md`.

---

## 1. Background & Goal

Spec 001 delivered the storefront shell, catalog, product detail (PDP) and about-us screens with a mocked static catalog. The PDP already offers variant selection and a personalization-notes field, but the purchase action ("Comprar") is intentionally disabled because no cart exists yet.

This increment turns the PDP into a real add-to-cart entry point and adds the two remaining customer-facing steps of the MVP funnel: **review the cart** and **complete a guest checkout that hands the order to WhatsApp**.

The goal is to let a Córdoba customer assemble a personalized order, review its cost, provide delivery details, and then continue to WhatsApp where personalization and payment (via alias) are finalized — while guaranteeing that **prices, totals and stock are always computed by the server**, never accepted from the browser. Because the database is not wired yet, the authoritative lookup reads the existing mock catalog; the same contract is designed to survive the move to persisted data in Spec 003 without changing the customer experience.

**Why mock-backed now:** it validates the full commercial flow end-to-end (selection → cart → checkout → WhatsApp message) with zero infrastructure, keeping the increment reviewable and leaving Spec 003 free to swap the data source behind an unchanged server contract.

---

## 2. Requirements

Requirements use **EARS** phrasing where natural, plus Given/When/Then or checklist acceptance criteria so each requirement can be validated independently. Requirement IDs (`RF-001`…, `RNF-001`…) are local to this spec.

### 2.1 Cart & PDP Add-to-Cart

#### RF-001 — Cart line data model
**The** cart **shall** represent each selected item as a line composed of: the numeric product identifier (`Product.id`), the selected variant identifier (only when the product defines variants), a positive integer quantity, and that line's personalization notes.
**Acceptance criteria**
- [ ] A line always carries a numeric `productId` (the catalog `Product.id`) and a positive integer quantity (default `1`).
- [ ] A line carries an optional string `variantId` when and only when the product defines variants (RD24).
- [ ] A line carries personalization notes (may be empty) scoped to that line, not to the whole cart.
- [ ] The stored line contains **no** price, line total, order total or stock value (see RF-003).
- [ ] Two lines are considered identical only when product, variant and notes all match (see RD19 for merge policy).

#### RF-002 — Add to cart from the product detail page
**When** a visitor on a PDP has chosen a product (and variant, where applicable), set a quantity, optionally entered personalization notes, and activates the primary purchase action, **the** app **shall** add that line to the cart and confirm the result in Spanish.
**Acceptance criteria**
- [ ] The previously disabled "Comprar" action becomes an **enabled add-to-cart action**; the disabled state and "available when cart is enabled" messaging are removed.
- [ ] The PDP exposes a quantity control defaulting to `1`; the control cannot produce a quantity below `1`.
- [ ] The action uses the currently selected variant and the current notes content from the PDP (no stale selection, no duplicated source of truth).
- [ ] For products with variants, the action requires a selected variant; for products without variants, no variant is sent.
- [ ] On success, the line is added/merged per RD19, a Spanish confirmation is shown, and the visitor can open the cart through the shared cart entry point. The entry point is a plain link and does not display an item count or badge (RD20).
- [ ] The action does not navigate away automatically; the visitor can keep shopping or open the cart.
- [ ] The action never sends price, total or stock data (RF-014).

#### RF-003 — Client-side cart persistence (non-authoritative)
**The** app **shall** persist the cart across page reloads and navigations within the same browser tab using that tab's `sessionStorage`, storing **only** product/variant identifiers, quantities and notes — never prices, totals or stock.
**Acceptance criteria**
- [ ] Adding items, reloading the page, and navigating between PDP, `/cart` and `/checkout` preserve the cart contents within the same tab.
- [ ] A **fresh tab opened by URL starts with an empty cart**. Duplicating a tab may copy the stored cart at creation time, but the two tabs never synchronize afterwards. Browser session restore may preserve the cart; there is no server session, no account and no cross-device sync (RD29).
- [ ] There is **no cross-tab synchronization**: changes in one tab never propagate to another live tab.
- [ ] A **missing** stored value is treated as a normal empty cart with **no** notice. Only a **corrupt or outdated-schema** payload degrades to an empty cart with a Spanish notice and never crashes or renders a broken page (RD16, RD29).
- [ ] Clearing the cart removes the persisted data.
- [ ] Adding a different product/variant/notes combination accumulates lines instead of overwriting the cart.
- [ ] No price, total or stock value is written to storage (RF-014).
- [ ] Retention follows the per-tab session-storage decision in RD16 and the qualification in RD29.

#### RF-004 — Cart review page at `/cart`
**When** the visitor navigates to `/cart`, **the** app **shall** render a Spanish cart review screen listing every line with its product name, selected variant label (when applicable), quantity, read-only personalization notes, unit price and line total, plus an order total and a checkout call to action.
**Acceptance criteria**
- [ ] The route is `/cart` (lowercase kebab-case) and returns HTTP 200.
- [ ] Each line shows: product name, variant label when present, quantity, personalization notes (read-only), unit price in ARS, and line total in ARS.
- [ ] A totals block shows the order total in ARS and, while any line is invalid, indicates that checkout is not yet possible.
- [ ] A primary call to action leads to `/checkout`; a secondary action clears the cart; a link returns to the catalog.
- [ ] Notes are displayed, not edited, in this increment (see Assumption A2).
- [ ] All monetary values originate from the server-authoritative lookup (RF-006).
- [ ] All customer-facing text is Spanish; the page defines Spanish `metadata` (RF-022).

#### RF-005 — Update quantity, remove items, clear cart
**The** cart **shall** let the visitor change a line's quantity, remove a line, and clear the entire cart, with the change reflected in both the persisted cart and the displayed totals.
**Acceptance criteria**
- [ ] Quantity can be increased and decreased; decreasing below `1` is prevented (the visitor must use remove instead).
- [ ] Quantity changes are persisted and immediately reflected in the cart lines and totals.
- [ ] Removing a line removes it from storage and from the totals.
- [ ] Clearing the cart requires an explicit confirmation step and removes all lines and stored data.
- [ ] Every control has an accessible Spanish name that identifies the affected product (RF-021).

#### RF-006 — Server-authoritative totals on the cart page
**Whenever** the cart displays monetary values, **the** app **shall** obtain prices, line totals and the order total from the server-side authoritative lookup over the stored identifiers, and **shall never** present a browser-computed price as authoritative.
**Acceptance criteria**
- [ ] Prices shown always reflect the current catalog price; no price snapshot is stored with the cart.
- [ ] Changing a quantity or removing a line triggers a fresh server lookup and updates the displayed totals accordingly.
- [ ] Until the server responds, the UI shows a pending state rather than guessed numbers; on lookup failure it shows a Spanish error and no invented totals.
- [ ] The displayed order total equals the sum of the server-returned **valid** line totals (RD25).
- [ ] A line whose product or variant no longer exists is flagged with a Spanish message, excluded from the total, and blocks checkout until removed or corrected.
- [ ] Totals are formatted in ARS via the shared formatting helper (RF-023).

#### RF-007 — Navigation entry point for the cart
**The** shared storefront navigation **shall** expose an entry point to the cart so the cart is reachable from every core screen, without JavaScript.
**Acceptance criteria**
- [ ] A plain "Carrito" link to `/cart` appears in the shared navigation on `/`, `/products`, `/products/[slug]`, `/about-us`, `/cart` and `/checkout`.
- [ ] The link is usable without JavaScript and is keyboard-reachable with visible focus.
- [ ] **No item count or badge is displayed** next to the link (RD20); the entry point is a plain, SSR-safe link.
- [ ] No link to admin or unimplemented routes is introduced; checkout is entered from the cart call to action (RD10).

#### RF-008 — Empty cart handling
**When** the cart is empty, **the** cart screen and the checkout entry **shall** show a Spanish empty state that guides the visitor back to the catalog instead of rendering an unusable form.
**Acceptance criteria**
- [ ] `/cart` with an empty cart shows a clear Spanish empty message and a link to `/products`.
- [ ] Opening `/checkout` with an empty (or fully invalid) cart shows a Spanish explanation and a link back to the cart/catalog; no submission is possible.
- [ ] The empty state is reachable both on direct deep-link and after clearing the cart.

### 2.2 Guest Checkout

#### RF-009 — Guest checkout route and fields
**When** the visitor proceeds from the cart, **the** app **shall** present a guest checkout form at `/checkout` collecting: full name, contact phone, delivery address within Córdoba, optional email, and optional delivery notes.
**Acceptance criteria**
- [ ] The route is `/checkout` (lowercase kebab-case) and returns HTTP 200.
- [ ] Required fields: **full name**, **contact phone**, **delivery address** (street and number) with **locality fixed to "Córdoba"** (presented read-only or as a fixed value, not a free-text option); email and delivery notes are optional (RD28).
- [ ] The delivery address is trimmed and must be **5–200 characters** and non-empty; there is **no** street-number format, zone, or postal-code validation (RD28).
- [ ] The form explicitly states that delivery is home delivery within Córdoba only (no in-store pickup).
- [ ] The form shows a compact order review (lines + item total; no shipping amount, per RD14) so the visitor knows what is being handed off.
- [ ] No registration, login or account creation is offered or required.
- [ ] All labels, helper texts and buttons are Spanish; the page defines Spanish `metadata` (RF-022).

#### RF-010 — Email is optional and never blocking
**The** checkout **shall** treat email as optional at every layer: optional in the form, optional in validation, and omitted from the order message when not provided.
**Acceptance criteria**
- [ ] Submitting with every required field valid and email empty succeeds.
- [ ] No validation error is produced for an empty email.
- [ ] When a non-empty email is provided, an invalid format produces a Spanish field error; when empty, no error.
- [ ] A non-empty email is limited to **254 characters**; exceeding it produces a Spanish field error (RD27).
- [ ] When email is absent, neither the summary nor the WhatsApp message contains an empty email placeholder.

#### RF-011 — Checkout field validation with Spanish errors
**The** app **shall** validate checkout input with shared Zod schemas (RD18) and Spanish field-level messages, and the server **shall** re-validate the same schemas authoritatively before producing any summary or WhatsApp link.
**Acceptance criteria**
- [ ] Empty required fields produce Spanish messages (e.g. "Ingresá tu nombre", "Ingresá un teléfono de contacto", "Ingresá tu dirección").
- [ ] Phone accepts common Argentine formats (spaces, dashes, optional `+54 9`) and is normalized before use; unusable values are rejected with a Spanish message.
- [ ] Delivery address must be 5–200 characters after trimming and non-empty; locality is fixed to Córdoba; the form communicates that deliveries outside Córdoba are not handled in this MVP (RD28).
- [ ] Email (when present) is at most **254 characters** (RD27), customer full name at most **80 characters**, contact phone at most **15 digits** after normalization, and delivery notes at most **300 characters**; values are trimmed before validation; over-limit values produce Spanish messages and are **not** truncated.
- [ ] Errors are announced to assistive technology and focus moves to the first error or an error summary (RF-021).
- [ ] The client uses the same shared Zod schema for convenience; the server re-validates that schema authoritatively and never trusts client-side validation (RF-014).

#### RF-012 — Submission gating and behaviour
**When** the visitor submits the checkout, **the** app **shall** process it only if the cart is non-empty and every line is valid, and **shall** communicate progress, success and failure in Spanish.
**Acceptance criteria**
- [ ] Submission is blocked while the cart is empty or while any line is invalid, with a Spanish explanation (RD25).
- [ ] The submit control enters a pending state and prevents duplicate submissions while the server step runs.
- [ ] On success, a Spanish order summary is displayed for confirmation and a WhatsApp handoff action becomes available (RF-019).
- [ ] On failure, a clear Spanish message is shown and **the form data and cart contents are preserved** (nothing is lost or silently reset).
- [ ] Submitting never claims that an order has been placed, paid or confirmed; the final coordination happens in the WhatsApp chat.
- [ ] No client-provided price or total influences the submission result.

#### RF-013 — Checkout order review (read-only)
**The** checkout **shall** let the visitor see the items and the authoritative item total being handed off before submitting, but **shall not** allow editing quantities or notes on this screen.
**Acceptance criteria**
- [ ] The review lists products, variants, quantities and notes, in Spanish.
- [ ] The item total is the server-derived total (RF-006/RF-014), not a browser computation.
- [ ] A link back to `/cart` is available for changes.
- [ ] No shipping amount is added; shipping is coordinated in the chat, per RD14.

### 2.3 Server-Side Validation & Pricing

#### RF-014 — Server-authoritative validation and pricing step
**The** system **shall** provide a server-side step that receives **only** cart identifiers, quantities, notes and checkout fields, and **shall** return an authoritative Spanish summary (validated lines, unit prices, line totals, order total) or a structured Spanish error response.
**Acceptance criteria**
- [ ] The request contract contains `productId`, optional `variantId`, quantities, notes and customer/delivery fields only (RD24); any **forged** price, total or stock field sent by the client is **stripped and ignored**, never echoed, and cannot change the computed total (RD23).
- [ ] The server resolves every product and variant against the authoritative catalog, recomputes all monetary values, and ignores client-side calculations entirely.
- [ ] Success responses include line-level detail (name, variant label, quantity, notes, unit price, line total) and the order total, in ARS.
- [ ] The same step (or a documented equivalent) is used for cart total display and for checkout submission, so cart and handoff totals can never disagree.
- [ ] The response never includes internal identifiers that expose implementation details beyond what the UI needs, and never includes secrets.
- [ ] A tampered request (e.g. a forged unit price) cannot change the computed total; the cart validation endpoint still returns `200` with correct totals (RD23).
- [ ] The public `POST` handlers enforce a small request-body size cap (e.g. 50 KB) and reject oversized bodies safely with a Spanish client error (RD32).

#### RF-015 — Catalog, quantity and stock validation
**The** server step **shall** reject, with a Spanish message per case, carts containing unknown products, unknown or missing variants, invalid quantities, or quantities exceeding availability (when availability is defined per RD15), as well as malformed checkout fields.
**Acceptance criteria**
- [ ] Unknown `productId` → Spanish error identifying the affected item; the rest of the cart is still reported for correction (RD25).
- [ ] Unknown `variantId`, or a missing variant for a product that requires one → Spanish error for that line.
- [ ] Quantity that is non-numeric, zero, negative or non-integer → Spanish error; quantity limits beyond availability follow RD15.
- [ ] When availability is defined for the product or variant, a quantity above it → Spanish error naming the item and the available quantity, and the line is not priced as valid; when availability is absent, the item is treated as available.
- [ ] An empty cart at submission → Spanish error and no summary/link.
- [ ] **Cart-stage size guard (schema-level 400):** at most **50 lines**, per-line notes at most **500 characters**, and total notes at most **5,000 characters**; over-limit carts are **rejected at the schema layer as `400`** with structured Spanish errors and **nothing is truncated** (RD26). The **`200` partial-valid** response is reserved for catalog/variant/quantity/stock line invalidity, not for these size limits.
- [ ] **Checkout message guard:** the message body must not exceed **1,500 characters**, or the encoded `wa.me` URL must not exceed **2,000 characters** (RD26); otherwise a Spanish error asks the visitor to reduce items/notes, with no truncation.
- [ ] All errors are returned as structured, field/line-scoped data so the UI can display them in place.

#### RF-016 — Temporary mock catalog source; no persistence
**The** server step **shall** read prices, variants and optional availability from the existing mock catalog, and **shall not** persist orders, mutate stock or touch a database in this increment.
**Acceptance criteria**
- [ ] No database, ORM, migration or seeding is introduced; no order record is created or claimed.
- [ ] The mock catalog remains the single source of product data; its shape may be extended only as required by RD15 (optional stock) and documented.
- [ ] The server contract is shaped so a future persisted data source (Spec 003) can replace the mock lookup without changing the customer-facing behaviour.
- [ ] No stock value is decremented or written anywhere.
- [ ] The WhatsApp handoff creates no `Order`, so the `AGENTS.md` persistence rule (rule 5) is **not** triggered; persistence of orders is owned by **Spec 003** (A8).

### 2.4 WhatsApp Handoff

#### RF-017 — Spanish WhatsApp order message
**The** server **shall** compose a Spanish, plain-text order message containing the validated items and the customer/delivery data, suitable for sending to the business WhatsApp number.
**Acceptance criteria**
- [ ] The message follows a **stable template**: store name (`coolbymood`), a customer/delivery block, item lines with product name, variant label (when present), quantity and that line's personalization notes (when present), the authoritative order total in ARS, a line stating that shipping is coordinated in the chat, and a line stating that payment is coordinated via alias (RD30).
- [ ] The message includes customer name, contact phone, delivery address within Córdoba (locality Córdoba), delivery notes when provided, and email only when provided.
- [ ] The alias **value** itself is never included; only the statement that payment is coordinated via alias in the chat (RD17).
- [ ] No shipping amount is added; the message states shipping is coordinated in the chat (RD14).
- [ ] The template itself contains **no emoji**; user-provided notes may contain emoji and are URL-encoded as-is (not rejected for emoji).
- [ ] The message is deterministic for a given server summary (testable), contains no secrets, internal IDs, stack traces or environment details.
- [ ] The message uses natural Argentine Spanish and readable separators/newlines; no HTML.
- [ ] The message is built only from server-validated data, never from raw client input.

#### RF-018 — `wa.me` deep link and environment-configured destination
**The** server **shall** produce a `wa.me` deep link whose destination number comes from the server-side `WHATSAPP_ORDER_PHONE` environment variable (RD13), with the order message URL-encoded.
**Acceptance criteria**
- [ ] The destination number is read from `WHATSAPP_ORDER_PHONE`; the real value is supplied out-of-band in `.env.local`, is never hardcoded, never committed, and never present in the spec, tests or fixtures.
- [ ] A clearly fake placeholder is provided in a **tracked** `.env.example` file (with a `!.env.example` exception in `.gitignore`); the placeholder is obviously not a real number.
- [ ] The number is normalized to international digits (no `+`, spaces or dashes) before building the link.
- [ ] The message is correctly URL-encoded (newlines, accents, `$`, and any user emoji as-is) so WhatsApp receives readable text.
- [ ] If the environment variable is missing or invalid, the server returns a controlled Spanish error (503) and **does not** fall back to any hardcoded number; no link is produced (RD31).
- [ ] Unit tests use an obviously fake destination value.
- [ ] The number is treated as business information, not a secret: it may appear in the generated link, but never in documentation, logs or error messages.

#### RF-019 — Handoff flow and failure handling
**When** the server returns a valid summary and link, **the** app **shall** show the Spanish summary and let the visitor continue to WhatsApp, while making clear that the order is finalized in the chat.
**Acceptance criteria**
- [ ] After a successful submission, the visitor sees: the order summary (items + total), the customer/delivery data used, and a primary action to continue on WhatsApp.
- [ ] The WhatsApp action opens the deep link in a new tab/app with `rel="noopener noreferrer"`, and the underlying message matches the summary shown.
- [ ] The cart is **not** automatically cleared, because nothing is persisted server-side; the visitor may clear it manually.
- [ ] The UI does not claim success beyond the handoff ("Tu pedido se coordina por WhatsApp") and never shows a fake order number or confirmation.
- [ ] If the link cannot be opened, the summary remains visible so the visitor can retry; any problem is explained in Spanish.
- [ ] Re-submitting the same cart produces a new equivalent message without duplicating persisted state (there is none).

### 2.5 Cross-Cutting Quality Requirements

#### RF-020 — Error handling and information safety
**The** system **shall** present all failures as clear, actionable Spanish messages and **shall not** expose internal details, secrets or environment values.
**Acceptance criteria**
- [ ] Field errors are shown next to their fields; cart/stock/unknown-item errors are shown against the affected line; system failures show a general Spanish message with a retry path.
- [ ] Error responses never contain stack traces, SQL, environment variable values, raw payload dumps or API keys.
- [ ] Invalid input is distinguishable from server failure by status semantics (client-error vs. server-error) without leaking internals.
- [ ] Malformed JSON or schema-invalid request bodies return `400` with a safe Spanish message; an oversized body is rejected safely (RD32).
- [ ] Network failure while validating prices or submitting leaves the cart and form intact and offers retry.

#### RF-021 — Accessibility
**The** cart and checkout screens **shall** be operable and understandable with a keyboard and assistive technology.
**Acceptance criteria**
- [ ] Every input, quantity control, remove/clear action and button has a programmatic Spanish label (no icon-only unlabeled controls).
- [ ] Helper text and error messages are associated with their fields; the error summary and dynamic messages are announced via a live region.
- [ ] Focus moves to the error summary (or first invalid field) on failed validation, and focus is visible on all interactive elements.
- [ ] Quantity and remove controls expose accessible names that identify the affected product (e.g. "Aumentar cantidad de Remera oversize estampada").
- [ ] Heading order is logical and the checkout form is grouped into meaningful sections.
- [ ] Target contrast and touch targets meet at least WCAG 2.1 AA and a 44px minimum for primary controls.

#### RF-022 — Spanish metadata for cart and checkout
**The** `/cart` and `/checkout` routes **shall** define Spanish `title`/`description` metadata and be excluded from search indexing.
**Acceptance criteria**
- [ ] `/cart` exposes a Spanish title (e.g. "Carrito — coolbymood") and a Spanish description.
- [ ] `/checkout` exposes a Spanish title (e.g. "Finalizar compra — coolbymood") and a Spanish description.
- [ ] Both routes set `robots` to noindex/nofollow (`index: false`, `follow: false`), excluding them from indexing (RD33).
- [ ] `lang` remains `es-AR` from the root layout; no nested `<main>` is introduced.

#### RF-023 — ARS formatting and Spanish copy consistency
**The** app **shall** format every monetary value in ARS via the existing shared formatting helper and keep all customer copy in Spanish while identifiers stay English.
**Acceptance criteria**
- [ ] All displayed prices/totals use the shared ARS helper (e.g. `$12.500`); no ad-hoc currency formatting is added.
- [ ] The WhatsApp message and all UI strings use the same ARS representation as the screens.
- [ ] Customer-facing strings (labels, buttons, states, errors, WhatsApp text) are Spanish (Argentina); component/prop/function/type identifiers and the spec are English.
- [ ] Product names and variant labels come from the catalog unchanged.

#### RF-024 — Unit-testable pure logic
**The** app **shall** isolate cart, validation, pricing and message-composition logic in pure functions and shared Zod schemas that can be unit-tested without a browser, network, database or real environment values.
**Acceptance criteria**
- [ ] At minimum, the following are pure and testable: line total and order total computation, cart payload normalization/validation, checkout field validation, quantity/stock validation, WhatsApp message composition, phone normalization, and deep-link encoding.
- [ ] Validation rules are defined in shared Zod schemas (RD18), usable by both client and server code and testable without a browser.
- [ ] Pure functions receive all external inputs as parameters — including the **injected catalog**, the **injected `formatARS` function**, the **limit constants**, and the destination number — so tests need no environment mutation (RD22).
- [ ] The unit-tested modules (`services/cart-service.ts`, `services/whatsapp-service.ts`, `lib/validation/cart.ts`, `lib/validation/checkout.ts`, `lib/whatsapp-config.ts`) have **no runtime project-internal imports**: they import only external `zod` and type-only imports (RD22).
- [ ] Limit constants live in the validation modules and are passed into services by the route handlers; `whatsapp-service.ts` exports its own message/URL limits (RD22).
- [ ] Tests run with `node --test` via `npm test`; no new test framework is introduced.
- [ ] Tests cover success paths and error paths (unknown product/variant, invalid quantity, empty cart, optional email present/absent/invalid, invalid checkout fields, oversized message/cart).
- [ ] Writing and running these tests is scheduled as tasks in `tasks.md`, not claimed as done here.

#### RF-025 — PDP add-to-cart feedback
**When** a visitor makes a valid click on the PDP add-to-cart button, **the** app **shall** show the `Loader` inside the button and disable it for 500 ms to prevent duplicate additions.
**Acceptance criteria**
- [ ] Each valid click triggers exactly one add attempt. Further activations during the 500 ms interval are ignored, not queued.
- [ ] After 500 ms, the button hides the `Loader`, restores its label and resumes its normal enabled or disabled state on both success and error.
- [ ] On success, the Spanish confirmation appears for 3 seconds independently of the `Loader`. Each new success restarts the full confirmation interval without extending the button lock.
- [ ] On error, the app clears any previous confirmation and shows the Spanish error instead.
- [ ] When the purchase panel unmounts, no pending `Loader` or confirmation timers remain and no loading state carries over to another product.

### 2.6 Non-Functional Requirements

#### RNF-001 — Build, type and lint integrity
**The** project **shall** build and type-check cleanly with the new routes and logic.
**Acceptance criteria**
- [ ] `npm run build` succeeds.
- [ ] No TypeScript errors under `strict`.
- [ ] `npm run lint` passes.

#### RNF-002 — Mobile-first, responsive
**The** cart and checkout **shall** be mobile-first and usable on small screens (Córdoba customers predominantly mobile).
**Acceptance criteria**
- [ ] No horizontal overflow at ~360px width on `/cart` and `/checkout`.
- [ ] Cart lines and checkout fields stack into a single column on small screens.
- [ ] Primary actions and quantity controls remain comfortably tappable (≥44px).
- [ ] Existing visual tokens and layout conventions are reused; no visual redesign of the storefront.

#### RNF-003 — Server-first rendering
**The** cart and checkout routes **shall** render as server components by default, using client components only for the interactive cart state, quantity controls, form state and handoff action.
**Acceptance criteria**
- [ ] Page shells and static content render on the server; `"use client"` is limited to the interactive boundaries.
- [ ] Domain/pricing/message logic stays out of presentational components.
- [ ] The server/client boundary is documented in `plan.md`.

#### RNF-004 — Environment and secrets discipline
**The** app **shall** read the WhatsApp destination (and any other configuration) from environment variables, validate it, and never commit secrets or `.env` files.
**Acceptance criteria**
- [ ] No real phone number, alias or token is hardcoded in source, tests, docs or the spec.
- [ ] The destination is read from `WHATSAPP_ORDER_PHONE` (RD13); `.env.local` remains git-ignored, and a tracked `.env.example` holds only a clearly fake placeholder via the `!.env.example` exception (RD34).
- [ ] **Startup-validation exception:** the `AGENTS.md` "validate environment variables at startup" rule applies to **required secrets**; `WHATSAPP_ORDER_PHONE` is **optional business configuration** validated **lazily at handoff**, returning a controlled Spanish 503 error when missing/invalid, with no fallback number (RD31).
- [ ] A missing or invalid required configuration value produces a controlled Spanish error, not a crash that exposes internals.
- [ ] Server-only values are not deliberately exposed to the browser bundle beyond what the generated link inherently contains.

#### RNF-005 — Minimal dependencies
**The** increment **shall** use only the already-present approved runtime dependencies for validation and cart state, and **shall not** add or remove any dependency.
**Acceptance criteria**
- [ ] The approved runtime dependency set is `next`, `react`, `react-dom`, `zod@^4.6.7` and `zustand@^5.1.0` (RD18, RD21); these are baseline dependencies already present in `package.json`/lock.
- [ ] `zod@^4.6.7` is the approved validation library and `zustand@^5.1.0` is the approved cart-state library (RD21).
- [ ] No dependency is installed, upgraded or removed by this increment (RD21, W1).
- [ ] Message composition remains hand-written and testable.

#### RNF-006 — Resilience and graceful degradation
**The** app **shall** degrade gracefully under missing configuration, unavailable server lookup or corrupted `sessionStorage`.
**Acceptance criteria**
- [ ] A missing stored cart is a normal empty cart with no notice; a corrupt/outdated stored cart yields an empty cart with a Spanish notice, never a crash (RD16/RD29).
- [ ] A failed price lookup or validation shows a Spanish retryable message and preserves user input.
- [ ] Missing WhatsApp configuration blocks only the handoff, with a clear Spanish explanation; cart and form remain intact.
- [ ] No white screen or unhandled error boundary violation on `/cart` or `/checkout`.

#### RNF-007 — Testing strategy alignment
**The** increment **shall** follow the established `node --test` conventions.
**Acceptance criteria**
- [ ] Test files are `.mjs` and import TypeScript modules with explicit `.ts` extensions, consistent with the existing setup; **no `tsconfig.json` change** (RD22).
- [ ] The unit-tested modules (`services/cart-service.ts`, `services/whatsapp-service.ts`, `lib/validation/cart.ts`, `lib/validation/checkout.ts`, `lib/whatsapp-config.ts`) have **no runtime project-internal imports** (only external `zod` and type-only imports), so they can be imported directly by `.mjs` tests (RD22).
- [ ] Tests may import `lib/format-ars.ts` directly and pass the real formatter; the catalog and limit constants are passed as parameters (RD22).
- [ ] Node `>=22.18` remains the documented runtime requirement.
- [ ] No test requires a database, network, browser or real WhatsApp number.
- [ ] Tests are deterministic and suitable for CI (`npm test`).

#### RNF-008 — Responsive interactions and feedback
**The** interactive cart and checkout **shall** give immediate, explicit feedback for every action.
**Acceptance criteria**
- [ ] Quantity/remove/clear actions update the UI immediately and reflect the persisted state.
- [ ] Totals display a pending indicator while the server lookup is in flight.
- [ ] Submit and handoff actions show pending/disabled states and cannot be double-triggered.
- [ ] Spanish success/error feedback is announced (RF-021) without full-page reloads.

#### RNF-009 — Next.js 16 Cache Components compatibility
**The** cart and checkout routes and their `POST` handlers **shall** remain compatible with Next.js 16 Cache Components.
**Acceptance criteria**
- [ ] `/cart`, `/checkout`, `/api/cart/validate` and `/api/checkout` do **not** export `dynamic`, `dynamicParams`, `revalidate`, `fetchCache`, or `runtime` route-segment config (RD35).
- [ ] `next build` succeeds with `cacheComponents` enabled and without eager environment reads at module scope.
- [ ] Because React Activity can preserve client state and re-run effects on visibility, the cart re-fetches authoritative totals on visibility/focus after a hidden→visible transition (RD35).

---

## 3. Assumptions

These are scope interpretations used to keep the spec complete; each follows from the approved increment scope and can be challenged by the product owner.

- **A1 — Mock catalog is the only data source.** Prices, variants and optional availability (per RD15) come from the existing mock catalog. Current catalog prices are authoritative at all times.
- **A2 — Notes are entered on the PDP only.** In this increment, personalization notes are added with the product on the PDP and displayed read-only in the cart and checkout. Changing notes means removing and re-adding the item.
- **A3 — One delivery address per order.** Home delivery within Córdoba only; the address is street-and-number text (5–200 characters after trimming), the locality is fixed to "Córdoba", and there is no postal-code/zone/street-number-format validation and no shipping-rate calculation (RD28).
- **A4 — Quantity is a positive integer.** No arbitrary per-product business cap is invented; the limits are availability/stock (per RD15) and the cart/message size guards (RD26).
- **A5 — Contact phone is the primary contact channel.** Email remains optional per the constitution.
- **A6 — Prices are never snapshotted.** The cart always reflects current catalog prices, and the WhatsApp total equals the last server-validated total shown to the customer.
- **A7 — Cart is per browser tab.** It lives in `sessionStorage` (RD16): no cross-tab sync, no cross-device sync and no server-side cart session. A fresh tab opens empty; duplicating a tab may copy the stored cart at creation but never syncs; browser session restore may preserve it (RD29).
- **A8 — Handoff is not an order.** No `Order` is created; final personalization, shipping coordination and payment are agreed in the WhatsApp chat. AGENTS rule 5 (persistence) is not triggered; Spec 003 owns persistence.
- **A9 — No accounts.** Guest-only, no registration, no login.
- **A10 — Spanish `es-AR` copy** for all new customer-facing text, including the WhatsApp message.
- **A11 — Admin is a placeholder only.** This increment does not implement admin functionality; only a build-safe `/admin` placeholder route exists for future stages (RD30).

---

## 4. Resolved Decisions

> Only decisions genuinely determined by the constitution, `AGENTS.md`, existing code or the approved scope. All product-owner questions are resolved here; see §5.

- **RD1 — Guest-only checkout; email optional.**
  Fixed by `docs/constitution.md` §2/§4 and `AGENTS.md` ("Optional Email Policy"). No registration UI, email never blocks submission.

- **RD2 — Home delivery only within Córdoba; no in-store pickup.**
  Fixed by the constitution §2/§3 and the about-us copy already shipped in Spec 001.

- **RD3 — Payment via alias coordinated in the WhatsApp chat; no payment gateway.**
  Fixed by the constitution §2 and Spec 001 RF-021.

- **RD4 — Prices, totals and stock are server-authoritative; client values are never trusted.**
  Fixed by the constitution §4, `AGENTS.md` rule 2 and Spec 001 RF-020.

- **RD5 — Mock catalog remains the data source; no database in this increment.**
  Fixed by Spec 001 RD5 and the `MEMORY.md` decision to defer PostgreSQL/Sequelize/orders to Spec 003.

- **RD6 — WhatsApp destination comes from a server-side environment variable, never hardcoded or committed.**
  Fixed by `AGENTS.md`/Spec 001 RNF-005 (no secrets, env discipline). The variable is `WHATSAPP_ORDER_PHONE` and its handling is fixed in RD13/RD31.

- **RD7 — Routes are English kebab-case: `/cart` and `/checkout`.**
  Fixed by Spec 001 RF-019 and RD10.

- **RD8 — ARS formatting uses the existing shared helper.**
  Fixed by Spec 001 RF-018/RF-013.

- **RD9 — Customer copy Spanish; code/identifiers English.**
  Fixed by the constitution and `AGENTS.md`.

- **RD10 — The shared navigation gains a cart entry; Spec 001 RD7's omission is superseded for `/cart`.**
  Spec 001 explicitly omitted cart links "until those routes are implemented"; `/cart` is implemented now, so the link is required. Checkout is entered from the cart call to action rather than a global nav link (keeps the flow linear). Admin links remain omitted.

- **RD11 — Server components by default; client components only for interaction.**
  Fixed by Spec 001 RNF-006.

- **RD12 — Cart state is client-side (`sessionStorage`) and non-authoritative, held in a zustand store.**
  Given by the approved increment scope, because there is no auth/server-side cart in the MVP and the server never trusts client values (RD4). The per-tab lifetime is fixed in RD16/RD29; the approved store technology is fixed in RD21.

- **RD13 — WhatsApp destination: server-only `WHATSAPP_ORDER_PHONE`.**
  Fixed by OQ-1(a). The value is E.164 digits (e.g. `549…`), supplied out-of-band in `.env.local` (never committed). `.env.example` contains a clearly fake placeholder. The real number is never hardcoded and never written in the spec, tests, docs or fixtures. A missing or invalid value yields a controlled Spanish 503 error and no link; there is no fallback destination (RD31).

- **RD14 — No shipping amount is added to totals.**
  Fixed by OQ-2(a). The cart totals, checkout review and order total contain items only. The WhatsApp message states that shipping is coordinated in the chat.

- **RD15 — Optional stock in the mock catalog.**
  Fixed by OQ-3(a). Products and/or variants may carry an optional availability value. When present, the server rejects quantities above it with a Spanish error naming the item and the available quantity. When absent, the item is treated as available. No stock is mutated.

- **RD16 — Cart persists per tab via `sessionStorage`.**
  Fixed by OQ-4. The cart survives reloads and navigations within the same tab, is not shared across live tabs, and is lost when the tab/browser session ends (subject to RD29). The stored payload is versioned; **missing** data is a normal empty cart with no notice, while **corrupt or outdated** data yields an empty cart plus a Spanish notice. There is no `localStorage` and no cross-tab sync.

- **RD17 — Payment alias is mentioned, never included.**
  Fixed by OQ-5(a). The message states that payment is coordinated via alias in the chat; the alias value never appears in the message.

- **RD18 — Shared validation uses Zod `^4.6.7`.**
  Fixed by OQ-6(b). `zod@^4.6.7` is an already-present approved runtime dependency and is the approved validation library. Shared schemas are the source of truth for client convenience and authoritative server re-validation. No other new dependency is added.

- **RD19 — Merge only when product, variant and notes all match.**
  Fixed by OQ-7(a). Adding the same product and variant with different notes creates separate cart lines.

- **RD20 — Cart entry point is a plain "Carrito" link with no count/badge.**
  Fixed by product-owner decision 1. The shared navigation shows a plain link; no item count/badge is displayed, keeping it JavaScript-free, SSR-safe and no-JS reachable. Plan decision D6 is retained.

- **RD21 — Zustand is the approved cart-state library.**
  Fixed by product-owner decision 2. Cart state uses a zustand store with the `persist` middleware backed by `sessionStorage`, versioned, storing only identifiers/quantity/notes, and hydration-safe after mount. `zustand@^5.1.0` is an already-present approved baseline dependency; no dependency is installed, upgraded or removed.

- **RD22 — Test strategy: isolate unit-tested modules from project-internal runtime imports.**
  Fixed by product-owner decision 5. The unit-tested modules (`services/cart-service.ts`, `services/whatsapp-service.ts`, `lib/validation/cart.ts`, `lib/validation/checkout.ts`, `lib/whatsapp-config.ts`) have **no runtime project-internal imports** — only external `zod` and type-only imports — so `.mjs` tests can import them with explicit `.ts` extensions without a `tsconfig.json` change. The catalog, the `formatARS` function and limit constants are injected as parameters. Limit constants live in the validation modules and are passed into services by the route handlers; `whatsapp-service.ts` exports its own message/URL limits. Tests may import `lib/format-ars.ts` directly and pass the real formatter.

- **RD23 — Forged price/total/stock fields are stripped and ignored.**
  Fixed by product-owner decision (M4). Zod strips unknown fields by default. Any client-sent price, total or stock field is stripped, never echoed, and cannot change computed totals; cart validation still returns `200` with correct totals and checkout ignores them. Tests assert this.

- **RD24 — Cart line identifier is numeric `productId` plus optional string `variantId`.**
  Fixed by product-owner decision (M5). Cart lines, schemas, services and error messages use numeric `productId` (the catalog `Product.id`) and optional string `variantId`.

- **RD25 — Cart validation returns a partial-valid result.**
  Fixed by product-owner decision (M1). `POST /api/cart/validate` returns `200` for any syntactically valid request, with per-line `valid` flags, priced valid lines, `orderTotal` = sum of valid lines, and `hasInvalidLines`; invalid lines carry line-scoped Spanish errors. Malformed JSON/schema → `400`. Checkout returns `400` if any line or customer field is invalid and produces no link.

- **RD26 — Cart-stage and message size guards.**
  Fixed by product-owner decision (M6). Cart-stage guard: at most **50 lines**, per-line notes at most **500 characters**, total notes at most **5,000 characters**; over-limit is **rejected** with Spanish errors and nothing is truncated. Checkout message guard: message body at most **1,500 characters** or encoded `wa.me` URL at most **2,000 characters**. Cart-stage limit violations (over 50 lines, over 500 per-line notes, over 5,000 total notes) are **schema-level `400`** with structured Spanish errors; the **`200` partial-valid** response is reserved for catalog/variant/quantity/stock line invalidity (RD25).

- **RD27 — Email maximum length.**
  Fixed by product-owner decision (M3). A non-empty email is limited to **254 characters**; exceeding it produces a Spanish field error. Empty email remains valid.

- **RD28 — Delivery address rule.**
  Fixed by product-owner decision (m2). Locality is fixed to "Córdoba" (read-only or fixed value); the address is trimmed to **5–200 characters** and must be non-empty; there is **no** street-number format, zone, or postal-code validation.

- **RD29 — `sessionStorage` semantics qualification.**
  Fixed by product-owner decision (M8/m1). A fresh tab opened by URL starts empty; duplicating a tab may copy the stored cart at creation but the tabs never sync; browser session restore may preserve the cart; there is no cross-tab sync. A missing key is a normal empty state with no notice; only corrupt/outdated payloads show the empty state plus a notice.

- **RD30 — Admin route is a build-safe placeholder only; stable WhatsApp template.**
  Fixed by product-owner decisions 3 and m6. `app/admin/page.tsx` is a valid build-safe server-component placeholder (Spanish metadata with `robots` noindex/nofollow, a heading and a short Spanish note that the panel will be available in a future stage; no auth, no data, no links, no admin functionality, no nested `<main>`). Admin functionality remains out of scope. The WhatsApp message follows a stable template (store name, customer/delivery block, items with variant/quantity/notes, ARS total, shipping coordinated in chat, alias mentioned only); the template avoids emoji, and user notes may contain emoji that are URL-encoded as-is.

- **RD31 — Environment validation timing exception.**
  Fixed by product-owner decision (M10). The `AGENTS.md` "validate env at startup" rule applies to required secrets. `WHATSAPP_ORDER_PHONE` is optional business configuration validated lazily at handoff; when missing/invalid the server returns a controlled **503** Spanish error. No fallback number.

- **RD32 — Request-body size cap.**
  Fixed by product-owner optional fixes. Public `POST` route handlers enforce a small request-body size cap (e.g. **50 KB**) and reject oversized bodies safely with a Spanish client error.

- **RD33 — Robots metadata shape.**
  Fixed by product-owner optional fixes. `/cart` and `/checkout` use the current Next.js `robots` shape `{ index: false, follow: false }`, not deprecated keys.

- **RD34 — `.env.example` is tracked.**
  Fixed by product-owner decision 4. `.env.example` contains only a clearly fake `WHATSAPP_ORDER_PHONE` placeholder and is committed via a `!.env.example` exception in `.gitignore`; `.env.local` remains ignored.

- **RD35 — Next.js 16 Cache Components constraints.**
  Fixed by product-owner decision (M9). `/cart`, `/checkout`, `/api/cart/validate` and `/api/checkout` must not export `dynamic`, `dynamicParams`, `revalidate`, `fetchCache`, or `runtime`. Because React Activity may preserve client state and re-run effects on visibility, the cart re-fetches on visibility/focus.

---

## 5. Open Questions (product owner)

**All questions resolved; none open.** The seven original product-owner decisions are recorded as RD13–RD19. The QA-review refinements are recorded as RD20–RD35 (cart entry/badge, zustand approval, test strategy, admin placeholder/baseline, strip-and-ignore forged fields, `productId` identifier, partial-valid cart response, cart/message size limits, email limit, address rule, `sessionStorage` qualification, env-validation exception, body cap, robots shape, `.env.example`, and Cache Components constraints).

---

## 6. Out of Scope (this spec)

- Database, PostgreSQL, Sequelize, models, migrations, seeders, orders API, order persistence or lookup (deferred to **Spec 003**).
- Stock mutation or any write to catalog availability.
- Admin panel **functionality** (catalog/pricing/stock/order management). Only a build-safe `/admin` placeholder route exists (RD30).
- Cloudinary or media uploads.
- Payment gateway (Mercado Pago or other), card flows, payment status.
- User accounts, registration, login, order history, saved addresses, emails sent to customers.
- In-store pickup, shipping-rate/zone calculation, postal-code validation.
- Discount codes, taxes, multi-currency.
- Editing personalization notes directly in the cart (Assumption A2).
- Analytics, marketing pixels, consent management.
