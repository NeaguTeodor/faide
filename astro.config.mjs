import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import cspHashes from "./integrations/csp-hashes.mjs";
import { SITE_URL } from "./src/config.ts";

export default defineConfig({
  site: SITE_URL,
  output: "static",
  trailingSlash: "ignore",
  build: {
    // /privacy.html instead of /privacy/index.html, so /privacy has no trailing-slash redirect
    format: "file",
    // Keep all CSS in external files so the CSP can use style-src 'self'
    inlineStylesheets: "never",
  },
  integrations: [sitemap(), cspHashes()],
});
