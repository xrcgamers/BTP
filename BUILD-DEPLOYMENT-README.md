# BTP Build & Deployment Readiness v1

This package was prepared from the uploaded full project.

## Fixed now

- Replaced the development-only `<title>btp</title>` baseline with BTP production metadata.
- Added an Apache/Hostinger SPA fallback so direct visits to routes such as `/about`, `/programs`, `/events` and `/donate` can resolve to the React application.
- Protected `.env` files in `.gitignore`.
- Removed the invalid relative sitemap reference from `robots.txt`.
- Added a sitemap template for use once the live domain is known.

## Important deployment note

Do **not** deploy `sitemap.production.template.xml` as-is. Once the real domain is confirmed, replace `YOUR-DOMAIN.example` with the HTTPS domain and save the result as `public/sitemap.xml`. Then add its absolute URL to `public/robots.txt`.

## Build

Use:

`npm run build`

The deployable frontend output is the generated `dist/` directory. Upload the contents of `dist/` to the Hostinger web root (`public_html`) for the static frontend.

The Pesapal server is a separate deployment concern and must not be placed into the static frontend bundle.

## Still intentionally unresolved

- final domain
- real BTP contact/social details
- photography rights/approved replacements
- live Pesapal credentials/API origin/IPN
- production sitemap absolute URLs
