import type { SiteContact } from "@/hooks/useSiteContact";
import { DEFAULT_SITE_CONTACT, phoneToE164 } from "@/lib/contactDefaults";

/**
 * Site-wide identity: engineering services and technical product supply.
 * Update VITE_SITE_URL in .env for accurate canonical & Open Graph URLs in production.
 */
export const SITE_NAME = "AMASPACE";
export const SITE_LEGAL_NAME = "Amaspace Building Service Company";

export const DEFAULT_TITLE = `${SITE_NAME} | Engineering Services & Products`;

export const DEFAULT_DESCRIPTION =
  "AMASPACE provides engineering services and technical products for buildings, industrial facilities and critical infrastructure. Explore MEP, fire protection, security, building controls and automation, or request a product quotation.";

export const DEFAULT_KEYWORDS =
  "AMASPACE, engineering services Nigeria, engineering products, MEP Lagos, fire detection, fire suppression, HVAC, electrical engineering, Desigo CC, building management systems, PLC HMI automation, security systems";

export const SITE_LOCALE = "en_NG";

/** Fallbacks only; prefer `useSiteContact()` in UI. */
export const CONTACT = {
  phoneDisplay: DEFAULT_SITE_CONTACT.phoneDisplay,
  phoneE164: phoneToE164(DEFAULT_SITE_CONTACT.phoneDisplay),
  email: DEFAULT_SITE_CONTACT.email,
  streetAddress: DEFAULT_SITE_CONTACT.addressLine1,
  addressLocality: "Lagos",
  addressRegion: "Lagos State",
  addressCountry: "NG",
} as const;

export function siteOrigin(): string {
  const fromEnv = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim().replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (typeof window !== "undefined") return window.location.origin;
  return "";
}

export function absoluteUrl(path: string): string {
  const base = siteOrigin();
  const p = path.startsWith("/") ? path : `/${path}`;
  return base ? `${base}${p}` : p;
}

/** Organization structured data for JSON-LD (aligned with corporate profile). */
export function getOrganizationJsonLd(contact?: SiteContact): Record<string, unknown> {
  const url = siteOrigin();
  const c = contact ?? {
    phoneDisplay: DEFAULT_SITE_CONTACT.phoneDisplay,
    email: DEFAULT_SITE_CONTACT.email,
    addressLine1: DEFAULT_SITE_CONTACT.addressLine1,
    addressLine2: DEFAULT_SITE_CONTACT.addressLine2,
  };
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_LEGAL_NAME,
    alternateName: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    email: c.email,
    telephone: phoneToE164(c.phoneDisplay),
    address: {
      "@type": "PostalAddress",
      streetAddress: [c.addressLine1, c.addressLine2].filter(Boolean).join(", "),
      addressLocality: "Lagos",
      addressRegion: "Lagos State",
      addressCountry: "NG",
    },
    areaServed: { "@type": "Country", name: "Nigeria" },
    knowsAbout: [
      "MEP engineering",
      "Fire safety and life safety systems",
      "Electrical and mechanical building services",
      "Security, CCTV, and access control",
      "Project and construction management",
    ],
  };
  if (url) {
    org.url = url;
    org.logo = absoluteUrl("/brand/amaspace-light.png");
  }
  return org;
}
