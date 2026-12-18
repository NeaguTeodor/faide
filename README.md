# faide flow

The website of faide flow (Forward AI Deploy Engineers), an AI software consultancy.

A static single-page presentation site, built with [Astro](https://astro.build) and hosted on
Cloudflare. No backend, no forms, no cookies.

Everything brand-, domain- or company-specific lives in [`src/config.ts`](src/config.ts).

## Local development

Requires Node 22 or newer (`.nvmrc` pins 22).

```sh
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static build into dist/
npm run preview   # serve the built dist/ locally
npm run check     # TypeScript / Astro diagnostics
npm run og        # regenerate public/og.png (see below)
```

## Project layout

| Path                          | What it is                                                      |
| ----------------------------- | --------------------------------------------------------------- |
| `src/config.ts`               | Single source of truth: URL, brand, contact email, company data |
| `src/styles/global.css`       | Design tokens (CSS variables) and base styles                   |
| `src/layouts/Base.astro`      | `<head>`: fonts, SEO, Open Graph, canonical, JSON-LD            |
| `src/components/`             | One component per page section                                  |
| `src/pages/`                  | `/`, `/privacy`, `404`, plus generated `robots.txt` and favicon |
| `public/_headers`             | Cloudflare security and cache headers                           |
| `integrations/csp-hashes.mjs` | Writes inline-script hashes into the CSP at build time          |
| `scripts/make-og.mjs`         | Renders the 1200×630 social image from the config               |
| `design/`                     | Original pitch deck the visual language comes from              |

### Content-Security-Policy

`public/_headers` contains the placeholder `__INLINE_SCRIPT_HASHES__`. During `npm run build` it is
replaced in `dist/_headers` with the sha256 hashes of the inline scripts in the built HTML, so the
policy needs no `'unsafe-inline'`. Nothing to maintain by hand; just don't remove the placeholder.

### Social image

`public/og.png` is generated, not hand-drawn. After changing `BRAND_NAME`, `BRAND_TLD` or
`BRAND_EXPANSION`, run `npm run og` and commit the new file. It needs a local Chrome or Edge;
set `CHROME_PATH` if it is not found automatically.

## Cloudflare

The site is deployed as a Cloudflare Worker that serves static assets only (`wrangler.jsonc`
points it at `dist/`). The Worker is connected to this Git repository with:

| Setting         | Value                 |
| --------------- | --------------------- |
| Build command   | `npm run build`       |
| Deploy command  | `npx wrangler deploy` |
| Build variable  | `NODE_VERSION=22`     |
| Branch          | `main`                |

Every push to `main` builds and deploys to production.

The site is served at `https://faideflow.com` (`SITE_URL` in `src/config.ts`), attached to the
Worker as a custom domain, with `www` redirecting to the apex. `dist/_headers` supplies the
security and cache headers.

To turn on analytics, enable **Web Analytics** for the domain in the Cloudflare dashboard. The
script is cookieless, and the CSP already allows it.

## If the domain changes

1. In `src/config.ts`, update `SITE_URL` (no trailing slash), `BRAND_TLD` and `CONTACT_EMAIL`.
2. Run `npm run og` to regenerate the social image, then commit and push.
3. In Cloudflare, add the new domain to the Worker under **Settings → Domains & Routes**.
4. Check after deploy: canonical URL and `og:url` in the page source, `/robots.txt`,
   `/sitemap-index.xml`, and that the mail link opens the right address.

## Before going live

- `/privacy` is a template and is marked as such on the page. Have it reviewed, then remove the
  notice in `src/pages/privacy.astro`.
