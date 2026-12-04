# faide

Static single-page presentation site, built with [Astro](https://astro.build) and hosted on
Cloudflare Pages. No backend, no forms, no cookies.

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
| `public/_headers`             | Cloudflare Pages security and cache headers                     |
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

## Cloudflare Pages

Create a Pages project connected to this Git repository with:

| Setting                | Value             |
| ---------------------- | ----------------- |
| Framework preset       | Astro             |
| Build command          | `npm run build`   |
| Build output directory | `dist`            |
| Environment variable   | `NODE_VERSION=22` |
| Production branch      | `main`            |

Every push to `main` deploys to production; other branches get preview URLs.

The project name decides the free address (`<name>.pages.dev`). If it is not
`faide.pages.dev`, update `SITE_URL` in `src/config.ts` to match.

To turn on analytics, enable **Web Analytics** for the Pages project in the Cloudflare dashboard.
Cloudflare injects its cookieless script automatically, and the CSP already allows it.

## When the domain is chosen

1. In `src/config.ts`, update:
   - `SITE_URL` — the final origin, e.g. `https://example.com` (no trailing slash)
   - `BRAND_TLD` — the part shown after the dot in the logo
   - `CONTACT_EMAIL` — the real contact address
2. Run `npm run og` to regenerate the social image, then commit and push.
3. In Cloudflare: **Pages project → Custom domains → Set up a domain**, and add the apex domain.
4. Add `www` as a second custom domain, then create a redirect from `www` to the apex
   (**Rules → Redirect Rules**, or a Bulk Redirect): `https://www.example.com/*` →
   `https://example.com/$1`, status 301.
5. Check after deploy: canonical URL and `og:url` in the page source, `/robots.txt`,
   `/sitemap-index.xml`, and that the mail link opens the right address.

## Before going live

- `CONTACT_EMAIL` is still a placeholder (`contact@example.com`).
- `/privacy` is a template and is marked as such on the page. Have it reviewed, then remove the
  notice in `src/pages/privacy.astro`.
