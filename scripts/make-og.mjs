/**
 * Renders public/og.png (1200x630) from the values in src/config.ts using a local
 * Chrome or Edge in headless mode. Run with `npm run og` after changing the brand.
 * Set CHROME_PATH if the browser is not found automatically.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { BRAND_EXPANSION, BRAND_NAME, BRAND_TLD } from "../src/config.ts";

const [lead, ...rest] = BRAND_NAME.split(" ");
const tail = rest.join("");

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const out = join(root, "public", "og.png");
const font = (p) => pathToFileURL(join(root, "node_modules", p)).href;

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome/Edge found. Set CHROME_PATH to a Chromium-based browser.");
  process.exit(1);
}

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:"Instrument Serif";src:url("${font("@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2")}")}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("${font("@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2")}")}
@font-face{font-family:"JetBrains Mono";font-weight:100 800;src:url("${font("@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2")}")}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;color:#eaf0f4;background:#0a0e13;
 background-image:radial-gradient(900px 420px at 85% -10%,#4fd1e822,transparent 70%),radial-gradient(700px 380px at -5% 105%,#ffb3471c,transparent 70%),linear-gradient(#0a0e13,#0f151c)}
body::before{content:"";position:absolute;inset:0;background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(ellipse at 50% 40%,#000 30%,transparent 80%)}
.bar{position:absolute;left:0;top:0;right:0;height:6px;background:linear-gradient(90deg,#4fd1e8,#ffb347,#c8f542)}
.mark{position:absolute;left:72px;top:195px;font:400 140px/.9 "Instrument Serif",serif;letter-spacing:-.04em;white-space:nowrap}
.dot{display:inline-block;width:24px;height:24px;border-radius:50%;background:#c8f542;margin:0 5px 0 7px;vertical-align:5px;box-shadow:0 0 0 7px #c8f54233}
.mark small{font-size:74px;color:#8a9aab;letter-spacing:-.02em}
.sub{position:absolute;left:78px;top:366px;font:500 20px "JetBrains Mono",monospace;letter-spacing:.2em;text-transform:uppercase;color:#c8f542}
.tag{position:absolute;left:76px;top:420px;font:400 52px/1.2 "Instrument Serif",serif}
.tag span{display:block;color:#8a9aab;font-style:italic}
svg{position:absolute;right:56px;top:60px;width:380px;height:380px}
</style>
<div class="bar"></div>
<svg viewBox="0 0 420 420"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#4fd1e8"/><stop offset=".5" stop-color="#ffb347"/><stop offset="1" stop-color="#c8f542"/></linearGradient></defs>
<path d="M30 330 C 30 150, 190 190, 200 120 S 330 40, 390 90" fill="none" stroke="url(#g)" stroke-width="3" stroke-dasharray="3 10" stroke-linecap="round"/>
<circle cx="30" cy="330" r="6" fill="#4fd1e8"/><circle cx="390" cy="90" r="11" fill="#c8f542"/></svg>
<div class="mark">${lead}${tail ? `<em>${tail}</em>` : ""}<span class="dot"></span><small>${BRAND_TLD}</small></div>
<div class="sub">${BRAND_EXPANSION}</div>
<div class="tag">Bring us the problem.<span>We deploy the answer.</span></div>`;

const tmp = mkdtempSync(join(tmpdir(), "og-"));
const page = join(tmp, "og.html");
writeFileSync(page, html);
try {
  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--allow-file-access-from-files",
      `--user-data-dir=${join(tmp, "profile")}`,
      "--window-size=1200,630",
      "--virtual-time-budget=3000",
      `--screenshot=${out}`,
      pathToFileURL(page).href,
    ],
    { stdio: "ignore" },
  );
  console.log(`Wrote ${out}`);
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 3 });
}
