# Implementation Plan — Spec 004: Authentication, Profile & Admin Access

Follow [the specification](spec.md) in three sequential phases. Preserve the existing mock implementation. No signup, new dependencies, administrative CRUD, or checkout rule changes. Specs 001 and 002 are read-only throughout.

## 1. Session reliability — T01–T02

**Coverage:** RF-001–RF-017; RNF-001–RNF-005.

- **T01 — Session contract.** In `services/authService.ts`, retain the expiring HTTP-only cookie and server authority. Distinguish a resolved null (signed out) from a rejected check (unavailable). In `types/auth.ts` and `stores/auth-store/authStore.ts`, distinguish checking, authenticated, signed out, and unavailable. Persist only ID and role with Zustand; never restore verified status from storage.
- **Pure decisions.** In `lib/auth-session.ts`, define `isSessionActive(session, today)` using a server-supplied epoch timestamp in milliseconds; a missing session or expiry at or before `today` is inactive. Keep `resolveVerification(state, outcome, requestVersion)` deterministic: ignore superseded results, clear identity on confirmed absence, and retain only unverified identity on failure. Keep clocks, cookies, network calls and navigation outside these functions.
- **T02 — Lifecycle and access.** Coordinate initial verification, visible `visibilitychange`, window `focus`, `online`, and manual retry in `hooks/useAuth.ts`. Share in-flight checks across consumers, clean up listeners, and invalidate obsolete requests on login/logout. Reconcile `components/ui/navbar.tsx`, `components/auth/profile-form.tsx`, `hooks/useAdminDashboard.ts`, and `app/(admin)/admin/layout.tsx` with the verified identity. Hide protected data while unverified; discard stale profile/dashboard data on identity changes. Keep server checks on every protected operation. Show retryable errors in Argentine Spanish. Leave the cart and guest checkout independent of auth.

**Rejected:** treating every exception as logout loses recoverable sessions; trusting a persisted role bypasses verification; polling adds requests when lifecycle events suffice.

## 2. Tests and verification — T03–T05

**Coverage:** RF-001–RF-017; RNF-001–RNF-010.

- **T03 — Automated tests.** Use existing `node --test` discovery with `.test.mjs` files beside `lib/auth-session.ts`, auth service logic and `lib/validation/checkout.ts`. Exercise production decisions with fixed `today` values, isolated mock users and controlled async outcomes. Test profile field mapping as well as validation. Avoid real credentials, wall-clock sleeps and a new browser test framework.
- **T04 — Browser checks.** Verify role-specific navigation, direct route denial, profile edits, cart preservation, two-tab account changes, expiry, focus, visibility, transient failure, retry and reconnection. Verify stale responses cannot restore access. Run both guest checkout paths through `app/api/checkout/route.ts` with a configured test destination. Inspect the decoded WhatsApp link without sending a message; compare notes and ARS totals against the validated cart. Check Spanish copy, layout, requests and console.
- **T05 — Release checks.** Run `npm test`, `npx tsc --noEmit`, `npm run lint` and `npm run build`. Stop the project dev server before building to avoid `.next` contention. Record actual results and blockers; a skipped build is not a pass.

## 3. Documentation and verified ZIP — T06–T07

**Coverage:** RF-001–RF-017 as documented and verified; RNF-011–RNF-015.

- **T06 — Documentation.** Update `README.md` and prepare `spec/004-auth-profile-admin/verification.md` with setup, configuration names, mock accounts and limits, role permissions, recovery behavior, checks, results and limitations. Never include private values.
- **T07 — Delivery.** Before implementation, capture sorted relative paths and SHA-256 file hashes for both protected directories outside the source tree. Compare the workspace and clean extraction against that baseline, including missing and extra files. Package the complete working source outside the project, including assets, dotfiles needed for setup, templates, manifests, lockfile, tests, documentation and all specs. Exclude secrets, local environments, dependencies, build outputs, caches and VCS metadata. Reject a patch-only archive or a tracked-files-only export that omits new sources. Extract elsewhere, compare manifests, run `npm ci`, repeat T05 and verify documented journeys. Record archive-specific results alongside the final ZIP so verification does not change the tested artifact.
