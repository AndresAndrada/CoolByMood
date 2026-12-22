# 005 — Tasks

- [x] **T01 — Implement the sidebar and both read-only views together** (RF-001–005, RNF-001–002). Done when “Órdenes” preserves sidebar states, `/admin/orders` explains WhatsApp and absent persistence, and `/admin/roles` shows both roles, dynamic counts including zero and actual permissions. Both routes inherit admin protection.
- [x] **T02 — Document and verify both routes** (RF-001–005, RNF-001–002). Done when route behavior and passing checks from `plan.md` are recorded here, direct visits confirm admin access, guest sign-in and customer profile redirects, and the diff confirms all exclusions.
  - **RF-001:** Confirm both sidebar links appear and only the exact match is styled as active and marked `aria-current="page"`: “Órdenes” on `/admin/orders`, “Roles” on `/admin/roles`.
  - **RF-003:** Record both visible counts (Administración / Cliente) with isolated data: 1 / 0 for one admin only and 0 / 1 for one customer only. Leave shared mocks unchanged.

## T02 verification — 2026-12-21 — PASS

- Documented both read-only routes in `docs/planned-routes.md`. `node --test --test-reporter=dot` passed 103/103; `npx next typegen`, `npx tsc --noEmit`, `npm run lint` and isolated `npm run build` passed (25/25, both routes listed). Temporary production server stopped and copy removed.
- **RF-001:** In production Chrome both sidebar links were visible. Only Órdenes on `/admin/orders` and Roles on `/admin/roles` had `aria-current="page"`, weight 700 and `text-amber-700`; hover classes were limited to inactive links. Tab showed cobalt focus on Roles; Enter navigated there. Neither page overflowed at 360px. Admin navigation requests returned 200; no console warnings or errors.
- **RF-002:** Órdenes explained in Spanish that orders are finalized via WhatsApp and not saved. No fabricated orders or actions.
- **RF-003–004:** Roles matched `/admin/users` (Administración / Cliente: 1 / 1). React static renders of the actual page with an isolated dashboard hook showed both labels: admin only 1 / 0, customer only 0 / 1. Shared mocks unchanged. Spanish permissions covered statistics, users, products, orders and roles for admins; customers can view and edit their own profile but cannot access administration.
- **RF-005:** Direct document loads of both URLs in Chrome showed the requested page for admins, `/auth/sign-in` for guests and `/profile` for customers.
- **RNF-001–002:** Reviewed the working diff against pre-existing local changes. T02 edited only the route map, this file and memory in place. All other tracked and non-ignored untracked paths and content matched the starting Git hashes. No changes to checkout, cart, sessions, dependencies or Specs 001/002/004; no new guards, CRUD or persistence.
