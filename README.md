# coolbymood

This Next.js storefront sells personalized products for home delivery in Córdoba, Argentina. Guests can choose variants, add customization notes and review a server-priced order in ARS without signing in. The WhatsApp link opens a draft for coordinating delivery and payment by alias. The app does not send messages, process payments or store orders.

## Run locally

1. Install Node.js 22.18 or later and npm. From the project root, run `npm ci`.
2. Set the server variables below in the process environment or an untracked `.env.local` at the project root. Never commit private values or prefix them with `NEXT_PUBLIC_`.
3. Run `npm run dev` and open [localhost:3000](http://localhost:3000). Restart the server after configuration changes. No database, migrations or Cloudinary account are required.

| Variable | When needed |
| --- | --- |
| `MOCK_CUSTOMER_PASSWORD` | Choose a local test password for username `cliente`. |
| `MOCK_ADMIN_PASSWORD` | Choose a different local test password for username `admin`. |
| `WHATSAPP_ORDER_PHONE` | Set a test destination in international digits including country code for checkout handoff. Missing or invalid configuration prevents link generation, not browsing. |

Unset passwords have a development-only fallback. Set explicit values for reproducible tests. Outside development, each account without a configured password is disabled. These are mock accounts, not production authentication.

## Access and recovery

- **Guest:** browse, customize, manage the cart and check out. Email is optional. The server validates prices, totals and stock. Signing out does not clear the per-tab cart.
- **Customer:** sign in at `/auth/sign-in` as `cliente` to edit your own name, phone and address at `/profile`. Email can be blank. There is no registration flow.
- **Administrator:** sign in as `admin` for the read-only statistics, users and products views. Administrators can also edit their own profile. See the [route map](docs/planned-routes.md).

The server checks an HTTP-only session cookie with an eight-hour lifetime. Sessions and profile edits live in one server process; a restart loses both. Multiple instances do not share this state. The browser caches only the account ID and role, never proof of access.

On load, tab return, focus or reconnection, protected content stays hidden until verification succeeds. A sign-in or sign-out in another tab triggers a fresh check. If verification fails, restore connectivity and select **Reintentar**. A confirmed missing or expired session clears the cached identity; sign in again. Checkout needs network access but not an authenticated session.

## Verify

After `npm ci`, run the following in a clean copy with no dev server running. Next.js generates route and image types locally; the archive intentionally excludes `.next/` and `next-env.d.ts`.

```bash
npm test
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
```

Run `npm start` after a successful build to check production behavior with explicit mock passwords. See the [verification report](spec/004-auth-profile-admin/verification.md) for browser steps, results and limits.
