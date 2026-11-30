# BTP Production Checklist

This cleanup intentionally does not invent information that is still unknown.

Before public launch:

- Replace the placeholder email, phone, WhatsApp number and social links in `src/config/contact.ts`.
- Confirm publication rights for all temporary development photography or replace it with BTP-owned/licensed photography.
- Set `VITE_SITE_URL` to the final HTTPS website origin.
- When Pesapal production is activated, set `VITE_PAYMENT_API_URL` to the live payment API origin and use production credentials/IPN on the server only.
- Run the final production build and test every route, dark/light theme, mobile navigation, WhatsApp/contact links and donation return flow.
- Add deployment-level SPA fallback/rewrite configuration appropriate to the selected Hostinger plan.
- Generate final `robots.txt` and `sitemap.xml` only after the live domain is known.

No live contact details, domain, social profile or payment credential has been guessed in this package.
