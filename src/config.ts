/**
 * Single source of truth for everything domain- or company-specific.
 * Nothing in this file may be duplicated elsewhere in the project.
 */

/** Canonical origin of the site, no trailing slash. */
export const SITE_URL = "https://faideflow.com";

/** Brand name as written in prose. The first word is what BRAND_EXPANSION spells out. */
export const BRAND_NAME = "faide flow";

/** Brand name without spaces, shown before the dot in the logo and used as the site name. */
export const BRAND_HANDLE = BRAND_NAME.replace(/\s+/g, "");

/** Shown after the dot in the logo. */
export const BRAND_TLD = "com";

/** Site name as it is written in running text, e.g. in the footer and privacy notice. */
export const BRAND_SITE = `${BRAND_HANDLE}.${BRAND_TLD}`;

/** What the first word of the brand name stands for. */
export const BRAND_EXPANSION = "Forward AI Deploy Engineers";

/** Public contact address, used for every mailto link. */
export const CONTACT_EMAIL = "contact@faideflow.com";

/** Legal entity operating the site. */
export const COMPANY = {
  name: "TONIC SOFT SRL",
  cui: "RO47405523",
  regCom: "J13/30/05",
  address: "Str. I.C. Brătianu nr. 102, Constanța, România",
  country: "Romania",
} as const;

/** Supervisory authority named in the privacy notice (follows COMPANY.country). */
export const DATA_PROTECTION_AUTHORITY = {
  name: "Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP)",
  url: "https://www.dataprotection.ro",
} as const;

/** Default page metadata. */
export const SITE_TITLE = `${BRAND_NAME} — ${BRAND_EXPANSION}`;
export const SITE_DESCRIPTION =
  `${BRAND_NAME} is an AI software consultancy. Bring us a problem: we analyze it, recommend a way forward, and deliver an agentic product or vouched AI engineers.`;

/** mailto link for the primary call to action. */
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}`;
