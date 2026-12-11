# coolbymood - Project Memory

Project record between sessions. Keep it short; summarize or remove stale content.

## Current Status
- Stack: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind 4.
- Spec 001 (`spec/001-project-structure-and-core-screens/`) is approved: 21 RF + 8 RNF, QA verdict PASS.
- T01 done: directory skeleton (`components/`, `hooks/`, `services/`, `lib/`, `models/`, `migrations/`, `seeders/` with `.gitkeep`) + `docs/planned-routes.md`; AGENTS.md package manager is npm.
- T02 done: `lib/format-ars.ts` + `node --test` (6/6 passing).
- T03 + T04 done: root shell (`components/dashboard/{navbar,footer,hero,featured-products}.tsx`), `lib/mock-products.ts` (6 items), Spanish `lang="es-AR"` + metadata, home at `/` = Hero + FeaturedProducts. Design tokens in `globals.css` (ink/paper/cobalt/pink/sun; Bricolage Grotesque display + Geist body). No `"use client"`, no new deps; single `<main>` in layout only.
- T05 + T06 done: `components/products/{product-card,product-grid,product-filters,variant-selector,personalization-notes,product-detail}.tsx` + `hooks/use-variant-selection.ts`; `Product` gained optional `variants?: ProductVariant[]` (sizes on Textiles, 12/17 oz on botella). Only `variant-selector`, `personalization-notes`, and the hook are `"use client"`. No routes created (PDP interaction verified in T08).
- T07 done: `app/products/page.tsx` server component (Spanish `metadata`, intro + `ProductFilters` + `ProductGrid` fed with `mockProducts`); "Productos — coolbymood". Grid updated to `grid-cols-2 md:grid-cols-3` (lg 4-col removed) per updated RNF-003.
- T08 done: `app/products/[slug]/page.tsx` (server component, mock lookup by slug, `notFound()` on miss, `generateMetadata` per-product Spanish title/description, "Volver a productos" link, no nested `<main>`). Added `generateStaticParams()` for the mock slugs — required by Next 16 Cache Components so `params` are known at build time (otherwise `next build` fails with blocking-prerender). Valid PDP 200, invalid slug 404; variant radio interaction + empty textarea verified.
- T09 done: `app/about-us/page.tsx` server component (Spanish `metadata` "Nosotros — coolbymood") composing `components/about-us/{brand-story,process-sublimation,process-stickers,delivery-whatsapp}.tsx`. Presentation-only, no `"use client"`, no data fetching, no nested `<main>`. Copy states Córdoba home delivery only (no local pickup), WhatsApp closure and payment by alias. Verified 200, one navbar/footer/main, no 360px overflow.
- T10 done: verification PASS — `npm run build`, `npm run lint`, `npm test` (6/6), `npx tsc --noEmit` clean; routes `/` 200, `/products` 200, `/products/remera-oversize-estampada` 200, `/products/no-existe` 404, `/about-us` 200; Spanish per-route metadata; single `<main>` + navbar/footer + `lang="es-AR"`; nav links only `/`, `/products`, `/about-us`; ARS `$` es-AR formatting; no 360px overflow; runtime deps only next/react/react-dom. All Spec 001 tasks complete.
- MVP is front-end only for now: `models/`, `migrations/`, `seeders/`, `lib/cloudinary.ts` are placeholders; no Sequelize/Cloudinary deps yet.

## Key Decisions & Architecture
- Package manager: **npm** (AGENTS.md amended from pnpm).
- Home route: `/`; routes: `/products`, `/products/[slug]`, `/about-us` (English kebab-case).
- Components: file-per-component `components/<name>/<component>.tsx`; `components/dashboard/` = storefront shell (navbar/footer/hero/featured), not admin.
- Separation: UI in `components/`, state/fetch in `hooks/`, domain/data in `services/` + `lib/`, DB in `models/`.
- `lang="es-AR"`; only root layout renders `<main>`; navbar condensed and JS-free; cart/checkout/admin links omitted.
- Currency ARS via `lib/format-ars.ts` (`$12.500`); tests via `node --test` with `.mjs` test files importing `./*.ts`; Node >=22.18 required.
- Product data mocked/static this increment.

## OpenCode Setup
- OpenCode v1.18.35 configured at project root: `opencode.json` (chrome-devtools MCP), `.opencode/agents/` (Coordinator, Plannificator, Implementer, reviewer, Production & SEO Auditor), `.opencode/commands/feature.md`.
- Agents fixed for coolbymood (was F1 Race Strategist content): coordinator.md, planner.md, Implementer.md. planner `specs/**` → `spec/**`; `task.md` → `tasks.md`; planner edit permission on `spec/**` set to allow.
- DB reset done 2026-12-11: backed up old `opencode.db` (77MB) to `opencode.db.bak-20261211-155329`, deleted it so opencode recreates a clean schema. `models`/`mcp list`/`agent list` all work now. Agents verified: Coordinator (primary), Plannificator, Implementer, reviewer, Production & SEO Auditor. MCP chrome-devtools connected.

## Learnings & Pitfalls to Avoid
- `node --test` needs `.mjs` test files (or `allowImportingTsExtensions`) to avoid TS5097 vs `next build` conflicts; Node >=22.18.
- Do not trust client prices/stock; compute on the server (future cart/checkout).
- Customer-facing copy in Spanish (Argentina); code/contracts in English.
