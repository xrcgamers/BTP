# BTP Pesapal Sandbox v1

This package intentionally does NOT replace DonatePage or its CSS.

1. Merge this ZIP into the BTP project.
2. `cd server` then `npm install`.
3. Copy `server/.env.example` to `server/.env`.
4. Add Pesapal sandbox consumer key/secret to SERVER env only.
5. Start with `npm run dev`.
6. Pesapal must reach the IPN over public HTTPS. During local testing, expose port 8787 with a temporary HTTPS development tunnel and set `PESAPAL_IPN_URL`.
7. POST `/api/payments/pesapal/register-ipn` once and copy returned `ipn_id` to `PESAPAL_NOTIFICATION_ID`; restart.
8. The frontend client is `src/lib/donations.ts`.

The existing DonatePage remains untouched to avoid regressions. Supply its current TSX next and wire its form to `createDonationCheckout()`, then redirect to `redirectUrl`.

On Pesapal callback, never assume success from the redirect. Read `OrderTrackingId` and verify it through `getDonationStatus()`. Pesapal's status API is the source of truth.

Production later: switch to `PESAPAL_ENV=live`, live credentials/URLs and a production-registered IPN ID. Hosting is intentionally not assumed.
