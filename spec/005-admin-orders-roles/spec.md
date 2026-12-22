# Spec 005 — Read-only Admin Orders and Roles

**Status:** Draft · **Scope:** Explicitly approved plan

## Purpose

Explain why orders are absent and let administrators review current role counts and permissions.

## Functional requirements

- **RF-001** — When the admin sidebar appears, it shall show “Órdenes” (`/admin/orders`) and “Roles” (`/admin/roles`). Only the link matching the current route exactly shall have active styling and the current-page indication. All links shall retain visible keyboard focus and inactive-only hover.
- **RF-002** — When an administrator opens `/admin/orders`, the page shall show a read-only empty state explaining that orders are finalized via WhatsApp and the store does not yet save them.
- **RF-003** — When an administrator opens `/admin/roles`, the page shall show “Administración” (`admin`) and “Cliente” (`customer`) read-only, counting each role from the current mock users, including zero.
- **RF-004** — When presenting permissions, the page shall describe only existing access: administrators can access the dashboard and the Users, Products, Orders and Roles pages; customers can view and edit their own profile but cannot access admin pages.
- **RF-005** — When either route is requested, including by direct URL, the store shall apply existing admin protection: only verified administrators may see the content. Guests go to sign-in and customers to their profile.

## Constraints

- **RNF-001** — The change shall preserve checkout, cart and session behavior and leave Specs 001, 002 and 004 unchanged.
- **RNF-002** — The change shall introduce no CRUD operations, order persistence or new dependencies.

## Verification

- **RF-003 — Zero count:** Use isolated user data without changing shared mocks. With one admin and no customers, expect Administración: 1 and Cliente: 0. With one customer and no admins, expect Administración: 0 and Cliente: 1. Both roles remain visible in each case.
