import type { APIRoute } from "astro";
import { BRAND_NAME } from "../config";

/** Favicon: first letter of the brand plus the lime logo dot. */
const letter = BRAND_NAME.charAt(0);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" rx="14" fill="#0a0e13"/>
<text x="27" y="49" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="52" fill="#eaf0f4">${letter}</text>
<circle cx="48" cy="44" r="7" fill="#c8f542"/>
</svg>
`;

export const GET: APIRoute = () =>
  new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
