# AGENTS.md - coolbymood E-Commerce MVP

Full-stack web application for **coolbymood** built with Next.js (App Router), React, TypeScript, Tailwind CSS, PostgreSQL, Sequelize ORM, and Cloudinary.
Language: English for codebase, API contracts, database schemas, and technical docs; Spanish for customer-facing UI text and WhatsApp order summaries.

## Tech Stack & Environment
- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS
- **Database & ORM:** PostgreSQL + Sequelize ORM
- **Media Storage:** Cloudinary
- **Package Manager:** `npm`
- **Target Market & Currency:** Córdoba, Argentina — Pesos Argentinos (`ARS`)
- **Checkout Flow (MVP):** Guest checkout (optional email, home delivery details, customization notes) with redirect to WhatsApp to refine customization details and share payment **alias** in chat.

## Memory & Context
- When starting a task, read `MEMORY.md` first to understand current project status, active MVP scope, and past decisions.
- Make small, focused, vertical changes on core MVP features. Do not rewrite working code unless required by a spec or a bug fix.
- When finishing a task, update `MEMORY.md` with current progress, files touched, and decisions made.

## Rules & Specifications
- Read `/docs/constitution.md` and the relevant feature spec (`spec/NNN~*/`) before modifying any code.
- Never commit secrets or `.env` files; validate environment variables at startup.
- Never trust prices, totals, or stock values sent from the client; compute and validate authoritative values on the server.
- Keep customer email optional in checkout; never require it as a mandatory field in the MVP.

## QA & Process Execution Rules
- Never launch detached or background `next dev` / `next start` servers (`Start-Process`, `&`, `nohup`) inside a QA verification command.
- Always run port/health checks with a short, explicit timeout and fail fast.
- Read `*.err` (and relevant `*.log` tails) immediately after a check fails or completes; do not leave sessions waiting on background handles.
- Clean up any test PIDs or temporary listeners before finishing the task.

#### Commands
- `pnpm run dev` — Run local development server (http://localhost:3000)
- `pnpm run build` — Verify production build and TypeScript compilation
- `pnpm run lint` — Run linter checks
- `pnpm run typecheck` — Run TypeScript type checks (if configured)
- `pnpm exec sequelize-cli db:migrate` — Run PostgreSQL migrations

## Project Directory Structure
- `app/` — Next.js App Router pages, layouts, error/loading boundaries, and Route Handlers
  - `app/api/` — Backend API endpoints (`/api/products`, `/api/orders`, `/api/upload`, `/api/admin/*`)
  - `app/page.tsx` — Storefront home page
  - `app/products/` — Catalog listing (PLP) and product/service detail (PDP) with customization notes
  - `app/checkout/` — Guest checkout form and WhatsApp redirect summary
  - `app/admin/` — Protected minimal backoffice for catalog, pricing, stock, and orders
- `components/` — Modular UI components (product cards, customization inputs, cart, checkout form, admin views)
  - `components/ui/` — Modular UI components (product cards, customization inputs, cart, checkout form, admin views, buttons, forms)
    - `components/ui/navbar.tsx` — Navbar UI component
    - `components/ui/footer.tsx` — Footer UI component
- `hooks/` — Custom React hooks for client state, API calls.
- `stores/` — Custom React hooks for client state, create general states like cart, checkout, and admin with persistence support without business logic.
- `services/` — Domain logic (order calculation, WhatsApp message builder, Cloudinary upload helper, DB services)
- `lib/` — Shared utilities, Sequelize initialization, validation schemas, and ARS formatting helpers
- `models/` — Sequelize models (`Product`, `ProductVariant`, `Order`, `OrderItem`)
- `types/` — TypeScript type definitions for common entities (e.g., `Product`, `ProductVariant`, `Order`, `OrderItem`)
- `migrations/` — Sequelize database migrations
- `seeders/` — Initial catalog seed data (textiles, sublimation items, stickers)
|
## Verification
- After each change, run build/typecheck/lint checks and verify affected flows in the browser (check UI layout, network requests, and console errors).
- Test key MVP journeys: browsing categories/items, adding customization notes, updating cart, submitting guest checkout (with and without optional email), and generating the WhatsApp link with accurate ARS totals.
- Verify all customer-facing texts are clear and natural in Spanish.
- Identify and remove any folders and files created or copied during each deployment that are not necessary for the optimal functioning of the project and repository.

## Core Business Rules & Constraints
1. **MVP Scope Discipline:** Focus strictly on catalog, customization notes, cart, guest checkout with WhatsApp handoff, and basic admin. Defer Mercado Pago and physical store pickup to future phases.
2. **Server-Side Pricing & Stock Integrity:** Always fetch authoritative product/variant prices and check stock/availability on the server when creating an order or WhatsApp handoff payload.
3. **Optional Email Policy:** In guest checkout, treat email as optional (`nullable` in DB and optional in validation).
4. **API Validation & Error Handling:** Validate all inputs on the server and return clear JSON error responses without exposing internal errors or secrets.
5. **Database Persistence:** Persist orders, items, customization notes, and delivery details in PostgreSQL using Sequelize transactions when creating orders or adjusting stock.
6. **Component Architecture:** Keep UI components focused on presentation/interaction; encapsulate reusable client state/fetching in `/hooks` and domain/DB/Cloudinary logic in `/services`.
7. **No Independent Decisions:** Present a concise implementation plan and request user approval before modifying files or adding dependencies.

## Skills Policy
- Canonical skill payload lives in `.agents/skills/`. Do not duplicate it into `skills/`, `.claude/skills/`, or other agent-specific folders.
- Active for this MVP: `frontend-design` (design guidance for pending cart/checkout/admin UI). It must not override the constitution, approved specs, or existing design tokens.
- Excluded: `memory-md-management` (it targets `CLAUDE.md`; this project's memory contract is `AGENTS.md` + `MEMORY.md`).
- `skills-lock.json` is not used by the app; do not re-add it unless an external installer is deliberately adopted.
- **Skill review at task close (mandatory):** at the end of every task, re-evaluate every active skill against the remaining MVP scope. State in the task report whether it stays or should be removed; if a skill is no longer useful, remove it from `.agents/skills/` and record the decision in `MEMORY.md`. Never keep a skill by inertia.
- When removing a skill, remove every junction/wrapper that points to it (e.g. `.claude/skills`, `.grok/skills`, `.minimax/skills`, etc.) with a non-recursive `rmdir`/junction removal so no dangling links remain.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
