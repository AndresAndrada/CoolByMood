# Spec 004 — Optional Authentication, Customer Profile & Admin Access

**Status:** Draft  
**Date:** 2026-12-19  
**Depends on:** Spec 001 and Spec 002

## 1. Purpose

Provide optional sign-in, editable customer profiles, and role-based administrative access without disrupting guest purchases. Keep session changes reliable and delivery reproducible.

## 2. Approved baseline

### Functional requirements

- **RF-001** — The store shall allow browsing, customization, cart management, and checkout without sign-in.
- **RF-002** — When valid mock credentials are submitted, the store shall authenticate the user and direct customers to their profile and administrators to the dashboard.
- **RF-003** — If credentials are invalid, the store shall display a clear error without establishing a session.
- **RF-004** — When the application reloads, the store shall restore signed-in access only after successful session verification.
- **RF-005** — When a user signs out, the store shall invalidate the session, clear the cached identity, and return to the storefront without changing cart items, quantities, variants, or customization notes.
- **RF-006** — While signed in, customers shall be able to view and edit their name, phone number, delivery address, and optional email.
- **RF-007** — When all required profile fields are valid, the store shall accept a missing or blank email.
- **RF-008** — The Navbar shall display navigation and account actions appropriate to the verified role or guest state.
- **RF-009** — If a guest or non-admin requests administrative content, the store shall deny access, including through direct navigation.
- **RF-010** — While an administrator is verified, the store shall provide a dedicated admin layout with sidebar links to Statistics, Users, and Products.
- **RF-011** — When a guest submits valid checkout details, the store shall generate the WhatsApp handoff with or without email.

### Non-functional requirements

- **RNF-001** — Authentication shall remain mock-based and persist only a minimal identity cache across reloads using the existing persistence capability.
- **RNF-002** — The store shall never grant protected access based solely on cached identity or role.
- **RNF-003** — The identity cache shall exclude passwords, session secrets, and personal profile details.
- **RNF-004** — Customer-facing messages shall use natural Argentine Spanish and monetary amounts shall use ARS.
- **RNF-005** — Checkout shall preserve authoritative price, total, and stock checks before generating the WhatsApp summary and retain customization notes.

## 3. Approved delta

### 3.1. Session revalidation

- **RF-012** — When the tab becomes visible again, the window regains focus, or connectivity returns, the store shall revalidate the current session.
- **RF-013** — When verification confirms an active session, the store shall synchronize identity, role, navigation, and access with the current session.
- **RF-014** — When verification confirms an absent, expired, or revoked session, the store shall clear the cached identity and remove protected access without clearing the cart.
- **RF-015** — If verification fails due to a network or service error, the store shall report that the session could not be verified rather than reporting a sign-out.
- **RF-016** — While verification remains unresolved, the store shall treat any cached identity as unverified, withhold protected content and actions, and keep guest checkout available. If verification fails, the store shall offer a retry.
- **RF-017** — When a subsequent check confirms a valid session, the store shall restore the appropriate access without another sign-in.

### 3.2. Verification and regression coverage

- **RNF-006** — Automated tests shall cover valid and invalid credentials, logout with cart preservation, restoration, expiration, role restrictions, revalidation triggers, verification errors, and recovery.
- **RNF-007** — Automated profile tests shall cover required fields and successful saves with and without email.
- **RNF-008** — Before delivery, the complete test suite, type checks, lint checks, and production build shall pass.
- **RNF-009** — Browser checks shall cover guest, customer, and administrator journeys, direct protected access, tab return, focus, and reconnection.
- **RNF-010** — End-to-end checks shall complete guest checkout twice, with and without email, verifying the WhatsApp link, accurate ARS totals, and customization notes in both cases.

### 3.3. Documentation and source delivery

- **RNF-011** — Documentation shall cover setup, configuration, mock accounts, permissions, session behavior and limitations, and verification steps.
- **RNF-012** — The verification report shall list checks performed, results, and remaining limitations.
- **RNF-013** — Delivery shall include a real, extractable ZIP containing complete project sources, assets, configuration templates, dependency manifests, lockfile, tests, specifications, and documentation. Both original Spec 001 and Spec 002 directories shall remain untouched in the workspace and be included in full at their original relative paths, byte-for-byte unchanged.
- **RNF-014** — The ZIP shall exclude secrets, private environment settings, installed dependencies, generated builds, caches, and version-control metadata.
- **RNF-015** — When the ZIP is extracted into a clean location, the documented installation, verification, and production build shall succeed. The delivery report shall confirm that both protected directories match their originals in the workspace and extracted ZIP.

## 4. Edge cases

- If a session expires during inactivity or a mock session disappears after restart, the store shall apply RF-014 only after confirmation.
- If another tab signs out, switches accounts, or changes roles, the next successful check shall reflect the new state, even if the cache claims administrator access.
- If an earlier verification result arrives after logout, it shall not restore the former session.
- If verification is unavailable, guests shall still be able to complete checkout without email.

## 5. Out of scope

Signup, mandatory accounts, new dependencies, production authentication, password recovery, email verification, multifactor authentication, additional administrative CRUD, and changes to payment, delivery, pricing, or checkout rules are excluded.

## 6. Acceptance criteria

- [ ] Baseline behavior is preserved, including the cart after logout.
- [ ] Visibility, focus, and reconnection trigger revalidation; errors remain distinct from confirmed sign-out.
- [ ] Unverified identities cannot grant protected access, and valid sessions recover without another login.
- [ ] Automated checks, browser journeys, both guest checkout scenarios, and the production build pass.
- [ ] Documentation and verification results accompany a cleanly tested source ZIP with Specs 001 and 002 intact.
- [ ] No signup or new dependencies are introduced.
