import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const PLACEHOLDER = "__INLINE_SCRIPT_HASHES__";
const INLINE_SCRIPT = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

/**
 * After the build, hashes every inline <script> in the generated HTML and writes the
 * hashes into the CSP in dist/_headers, so the policy never needs 'unsafe-inline'.
 */
export default function cspHashes() {
  return {
    name: "csp-hashes",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const hashes = new Set();
        for (const file of await htmlFiles(root)) {
          const html = await readFile(file, "utf8");
          for (const [, body] of html.matchAll(INLINE_SCRIPT)) {
            if (body) hashes.add(`'sha256-${createHash("sha256").update(body).digest("base64")}'`);
          }
        }
        const headersPath = join(root, "_headers");
        const headers = await readFile(headersPath, "utf8");
        if (!headers.includes(PLACEHOLDER)) {
          throw new Error(`csp-hashes: ${PLACEHOLDER} not found in public/_headers`);
        }
        await writeFile(headersPath, headers.replaceAll(PLACEHOLDER, [...hashes].join(" ")));
        logger.info(`wrote ${hashes.size} inline script hash(es) to _headers`);
      },
    },
  };
}
