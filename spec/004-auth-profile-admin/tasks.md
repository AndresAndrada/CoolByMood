# Tasks — Spec 004: Authentication, Profile & Admin Access

Follow [plan.md](plan.md) in order. Before T01, capture the read-only path and SHA-256 manifests for Specs 001 and 002 outside the project. Never edit or delete either directory. No signup or new dependencies.

## 1. Session reliability

- [x] **T01 — Separate session outcomes** (RF-002–RF-005, RF-009, RF-013–RF-017; RNF-001–RNF-003). **Done when:** server expiry is deterministic, confirmed absence clears identity, errors retain only unverified identity, and neither cached roles nor stale responses grant access.
- [x] **T02 — Revalidate and reconcile access** (RF-001–RF-017; RNF-001–RNF-005). **Done when:** initial load, tab return, focus, reconnection and retry refresh the session; protected views and Navbar reflect the verified role; errors offer Spanish retry; logout preserves the entire cart and guest checkout remains independent.

## 2. Tests and verification

- [x] **T03 — Automate auth and profile regressions** (RF-002–RF-010, RF-012–RF-017; RNF-006–RNF-007). **Done when:** `node --test` passes valid/invalid login, restoration, expiry boundaries, role denial, logout with cart retention, stale responses, lifecycle triggers, failure/recovery, required profile fields and saves with and without email.
- [x] **T04 — Exercise browser journeys** (RF-001–RF-017; RNF-004–RNF-005, RNF-009–RNF-010). **Done when:** guest, customer and admin journeys pass, including direct URL checks, sidebar navigation, cross-tab changes, failure and recovery. Both guest runs (email present/absent) reach a valid WhatsApp link with correct variants, quantities, notes and ARS totals. Record browser evidence.
- [x] **T05 — Run full checks** (RF-001–RF-017; RNF-008). **Done when:** the full test suite, TypeScript, lint and production build all exit successfully and results are recorded.
  - 2026-12-20 PASS: `npm test` (98 passed, 0 failed/skipped), `npx tsc --noEmit`, `npm run lint` and isolated `npm run build` (Next 16.5.1, 23/23) all exited 0. First test output pipe broke because `rg` was unavailable; full rerun passed. Specs 001/002 paths and SHA-256 matched T01 (6/6).

### T04 retest — 2026-12-20 — PASS

- Isolated production Chrome: held the real admin verification HTTP 200, logged out in another tab, dispatched focus and released the stale result. Main stayed empty while the new HTTP 200 was held. Releasing it cleared identity without another focus. DOM observer saw no sidebar or admin link return. Direct `/admin` redirected to sign-in. Cart storage unchanged. Cross-tab admin login also replaced the customer's open profile without waiting for focus.
- Repeated guest and customer direct denials, invalid login, both profile saves and restoration, all three sidebar routes, visible visibilitychange, focus, failed verification/retry, offline/reconnection and nine-hour server clock advance. No console warnings/errors or observed overflow (storefront and profile at 360 px).
- Repeated both guest journeys below. Both checkout POSTs returned 200 and decoded links matched the test destination, email inclusion, variants, quantities, notes and validated ARS totals ($56.700 / $75.600). No WhatsApp navigation or sends. Regression added; 98/98 tests, TypeScript, lint and isolated build passed.

### T04 initial browser evidence — 2026-12-19 — resolved above

- Chrome, isolated production build, synthetic data. Guest `/admin/users` and `/profile` → `/auth/sign-in`; incorrect password rejected in Spanish. Customer `/admin/products` → `/profile`. Profile saves with and without email succeeded; edited name and blank email survived navigation. Admin sidebar opened Statistics, Users and Products. Guest, customer and admin navigation matched roles in normal operation.
- Guest catalog → personalized shirt → cart adjustments → checkout at 360 px. Cart validation and both checkout POSTs returned 200. Decoded HTTPS `wa.me` links matched the test destination and validated totals at ARS $18.900/unit: no email L ×2 + M ×1 = $56.700; with email L ×3 + M ×1 = $75.600. Both preserved L “Azul & sol”, M “Rosa + luna” and “Timbre 2”; only the second included email. No link opened or message sent. Stored cart identical after logout. No console errors/warnings in inspected tabs.
- Dispatched visible visibilitychange after second-tab login replaced customer profile with admin profile. Rejected check and Chrome offline both hid admin content; Spanish retry and reconnection restored it. Separate isolated server clock advanced nine hours: focus removed access and cleared identity.
- **FAIL — stale access after cross-tab logout (RF-012–016).** In admin tab B, dispatch focus and hold the actual verification response (HTTP 200) before delivery to the app. Sign out in tab A; confirm storefront and intact cart. Dispatch focus in B while its check is pending, then release the old response. Navbar, sidebar and statistics reappeared. Another focus cleared them. Fresh `/admin` navigation redirected to sign-in; no new server authorization demonstrated. Repeat after correction before checking T04.

## 3. Documentation and ZIP

- [x] **T06 — Document usage and evidence** (RF-001–RF-017; RNF-011–RNF-012). **Done when:** setup, configuration, mock accounts, permissions, session limits, recovery steps, executed checks, outcomes and limitations are documented without secrets.
  - 2026-12-20 PASS: [Setup](../../README.md), [routes](../../docs/planned-routes.md) and [verification report](verification.md) reviewed against implementation and build output. Tests 98/98, TypeScript and lint clean, isolated build 23/23. Specs 001/002 matched T01 (6/6).
- [x] **T07 — Package and verify complete sources** (RF-001–RF-017; RNF-013–RNF-015). **Done when:** a real ZIP contains all required sources and no excluded files, both protected directory manifests match the baseline in the workspace and extraction, and clean installation, T05 and documented journeys pass from the extracted copy. Attach verification results to delivery.
  - 2026-12-20 PASS: [Release verification](../../docs/004-auth-profile-admin.verification.md) records the tested ZIP digest, clean installation, automated checks, Chrome journeys, T01 comparisons and non-blocking warnings.
