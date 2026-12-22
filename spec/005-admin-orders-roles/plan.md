# 005 — Read-only admin orders and roles

## Implementation decisions

- **RF-001:** Correct “Ordenes” to “Órdenes” in `components/ui/siderBar.tsx`. Keep exact matching, bold amber styling, `aria-current="page"`, visible focus and inactive-only hover.
- **RF-002, RF-005:** Add `app/(admin)/admin/orders/page.tsx`. Explain in Spanish that orders are finalized via WhatsApp and are not yet saved. Show no fabricated records.
- **RF-003–RF-005:** Add `app/(admin)/admin/roles/page.tsx`. Use a pure count by role over `useAdminDashboard().users`, not hardcoded totals. Show Administración and Cliente even at zero, with only the permissions in RF-004. No date logic or `today` input is needed.
- **RF-005, RNF-001–002:** Both views inherit the existing admin layout and access checks. No separate guards, CRUD, persistence, dependencies or changes to checkout, cart, sessions or Specs 001/002/004.

## Documentation and verification (all requirements)

Document both read-only routes and results in `tasks.md`. Run `node --test`, `npx next typegen`, `npx tsc --noEmit`, `npm run lint` and an isolated production build. Check sidebar navigation, direct access by role, Spanish copy, permissions and counts against mock users in the browser. Review the diff for scope compliance.

- **RF-001:** Verify both sidebar links are visible. Only “Órdenes” is active on `/admin/orders` and only “Roles” on `/admin/roles`, with bold amber styling and `aria-current="page"` on the exact match.
- **RF-003:** Use isolated user lists without changing shared mocks. Expect Administración / Cliente counts of 1 / 0 with one admin only and 0 / 1 with one customer only. Both roles remain visible in each case.
