# Spec 004 — T07 release verification · 2026-12-20 · PASS

Artifact: [004-auth-profile-admin.zip](004-auth-profile-admin.zip), 988,213 bytes, 117 unique file paths. SHA-256:

`e927f6be14051fd2e150b308f5cd3626e7bff04f2429171e369ce4178c84c929`

The ZIP was built outside the workspace and extracted into a new directory. All 117 extracted file hashes matched the source snapshot. The delivered copy has the same digest as the archive tested. This report and the final workspace task checkmark were recorded after verification, not added back into the tested ZIP.

## Contents and integrity

- Included working sources (including untracked additions), assets, public files, tests, package manifest and lockfile, build and lint configuration, `.gitignore`, `.env.example`, README, technical docs and all specs. No nested ZIPs, private environment files, local agent state, installed dependencies, generated Next.js files, caches or VCS metadata.
- Compared sorted relative paths and SHA-256 hashes with the original T01 manifest: 6/6 matched in the workspace and 6/6 in the release extraction, with no missing or extra files in Specs 001/002.

## Clean extraction

Node 22.21.0, npm 10.9.4, Next.js 16.5.1. No private environment file was copied. `npm ci --no-fund --no-audit` installed 355 packages. `npm test` and `node --test` passed 98/98. `npx next typegen`, `npx tsc --noEmit`, `npm run lint` and `npm run build` exited 0 (23/23 pages).

An initial clean run attempted TypeScript before Next generated `LayoutProps` and image declarations. The README now includes `npx next typegen`; a new ZIP and fresh extraction passed the complete sequence. npm warned about ESLint 10 peer ranges in the import, JSX accessibility and React plugins under `eslint-config-next`. No package or configuration changes were needed.

## Chrome journeys against the extracted production build

- Synthetic runtime settings only. Guest direct profile/admin denial, invalid credentials, customer login, profile saves with and without email, restoration, customer admin denial and all three admin sidebar views passed.
- Cross-tab account replacement, visibility and focus events, rejected verification and retry, offline/reconnection, and expiry with a nine-hour test server clock advance passed. During cross-tab logout, releasing the stale HTTP 200 before the fresh response did not expose admin navigation or data. Direct admin navigation returned to sign-in. The serialized cart remained identical.
- Both guest checkout requests returned 200. Decoded test links matched the validated ARS totals: L ×2 and M ×1 without email ($56.700); L ×3 and M ×1 with email ($75.600). Both preserved `Azul & sol`, `Rosa + luna` and `Timbre 2`. No link opened or message sent. No console warnings or errors observed; mobile storefront and profile fit 360 px.

Scope: single-process mock and browser handoff only. No external delivery, payment or persistence was tested.
