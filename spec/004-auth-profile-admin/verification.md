# Spec 004 verification report — 2026-12-20

Scope: RF-001–017 and RNF-001–012. Use the [setup and recovery guide](../../README.md) and [route map](../../docs/planned-routes.md). Use synthetic customer details, a test destination and two tabs in the same browser context. Do not open or send the WhatsApp draft.

## Automated checks

T05 ran on Node 22.21.0 with Next.js 16.5.1. All commands exited 0.

| Command | Result |
| --- | --- |
| `npm test` | 98 passed, none failed or skipped. Includes credentials, expiry boundaries, role checks, stale responses, cart retention, lifecycle events and profile validation. |
| `npx tsc --noEmit` | No diagnostics. |
| `npm run lint` | No errors or warnings. |
| `npm run build` | Isolated production build completed, 23/23 pages generated. |

## Chrome production checks (T04 retest)

1. **Guest:** open `/profile` and `/admin/users` directly. Both redirected to sign-in. Invalid credentials produced a Spanish error. Browsing, customization and checkout remained public.
2. **Customer:** sign in as `cliente`, edit the profile with and without email, then visit `/admin/products`. Both saves succeeded. The redirect to `/profile` showed the edited name and blank email.
3. **Administrator:** sign in as `admin` in the other tab. The open customer profile switched accounts. Statistics, Users and Products opened through the sidebar. Signing out returned to the storefront with identical serialized cart contents.
4. **Recovery:** trigger visible-tab and focus events, reject a verification request, then use **Reintentar**. Separately switch Chrome offline and back online. Protected data disappeared during failure and returned on success without signing in again. Advancing the isolated server clock nine hours and triggering focus cleared the expired identity.
5. **Delayed response:** hold an admin verification response, sign out in the other tab, trigger focus and release the old response before the new one. The initial run exposed stale admin UI. After cross-tab invalidation was added, a DOM observer saw no admin link or sidebar return. The new check confirmed sign-out; direct `/admin` access redirected to sign-in.

### Guest checkout evidence

Add the printed oversize shirt in L and M, change quantities in `/cart`, then review and confirm `/checkout` twice. Inspect the generated `wa.me` URL's decoded `text` parameter without following the link. Both checkout requests returned HTTP 200. The test destination, email inclusion and totals matched the validated cart at ARS $18.900 per shirt.

| Email | L (`Azul & sol`) | M (`Rosa + luna`) | ARS total |
| --- | --- | --- | --- |
| Omitted | 2 × $18.900 | 1 × $18.900 | $56.700 |
| Present | 3 × $18.900 | 1 × $18.900 | $75.600 |

Both drafts preserved delivery note `Timbre 2`. No messages were sent. No console warnings or errors were observed in the reviewed tabs; the storefront and profile fit a 360 px viewport. See [task evidence](tasks.md) for the original failure and retest.

## Limits

These checks cover a single-process mock, not production identity management, durable storage, administrative writes, payment processing or WhatsApp delivery. Browser checks used Chrome, including controlled events and an adjusted test clock. T05 verified the workspace, not an extracted archive. For T07, see `004-auth-profile-admin.verification.md` alongside the ZIP. The archive is frozen before testing; the external report records its digest and clean-extraction results.
