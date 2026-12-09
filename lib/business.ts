/**
 * Central source of truth for MH Traders business information.
 *
 * Everything on the website (header, footer, contact sections, map, SEO
 * metadata and structured data) reads from this single object. If you need
 * to change a phone number or an address, change it here — nowhere else.
 *
 * ─────────────────────────────────────────────────────────────────────
 * TODO: Replace the placeholder values below with verified MH Traders
 * business information. Until a field's `verified` flag is `true`, the
 * website deliberately shows a clearly-marked placeholder instead of the
 * value, so we never publish invented contact details.
 *
 * When you fill in a real value, also set `verified: true` for that field.
 * ─────────────────────────────────────────────────────────────────────
 */

export type ContactField = {
  value: string;
  verified: boolean;
};

type PhoneField = { tel: string; display: string; verified: boolean };
type WhatsAppField = { number: string; display: string; verified: boolean };

export const business = {
  name: "MH Traders",
  legalName: "MH Traders",
  tagline: "Industrial Bearings & Conveyor Products Supplier",
  foundingYear: 1993,
  experienceLabel: "33+ years",

  // Short description used in metadata, schema and the footer.
  description:
    "MH Traders is a Kolkata-based industrial trading firm supplying ball bearings, industrial bearings, conveyor belts and related power transmission products to business customers since 1993.",

  address: {
    street: "34, Strand Road, 2nd Floor, Room No. 3, Gupta Mansion",
    streetVerified: true,
    city: "Kolkata",
    state: "West Bengal",
    postalCode: "700001",
    country: "India",
    countryCode: "IN",
  },

  contact: {
    phone: {
      display: "+91 98304 51242",
      tel: "+919830451242",
      verified: true,
    } satisfies PhoneField,
    whatsapp: {
      // Digits only, with country code, used for wa.me links.
      number: "919830451242",
      display: "+91 98304 51242",
      verified: true,
    } satisfies WhatsAppField,
    email: {
      value: "inquiry@mhtraders.in",
      verified: true,
    } satisfies ContactField,
  },

  /**
   * Google Maps — embed via a place query (works without an API key) and a
   * directions deep-link. The map pin itself resolves from the address text.
   */
  map: {
    embedUrl:
      "https://www.google.com/maps?q=34+Strand+Road%2C+Gupta+Mansion%2C+Kolkata+700001%2C+India&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=34+Strand+Road%2C+Gupta+Mansion%2C+Kolkata+700001%2C+India",
    // Approximate Strand Road coordinates — confirm exact building coords if
    // precise schema pins matter.
    latitude: 22.5846,
    longitude: 88.3519,
  },

  openingHours: [
    { days: "Monday – Saturday", hours: "9:00 AM – 9:00 PM" },
    { days: "Sunday", hours: "Closed" },
  ],

  // Override in .env.local as NEXT_PUBLIC_SITE_URL when deployed.
  websiteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mhtraders.in",
} as const;

/* Helpers ------------------------------------------------------------ */

export const SITE_URL = (business.websiteUrl || "").replace(/\/+$/, "");

export function absoluteUrl(path = ""): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}

/** "MH Traders, Kolkata, West Bengal, India" — used for local SEO. */
export function businessLocationLine(): string {
  const { address } = business;
  return [address.city, address.state, address.country]
    .filter(Boolean)
    .join(", ");
}

/** Full formatted address split into lines for display. */
export function addressLines(): string[] {
  const { address } = business;
  return [
    address.street,
    `${address.city}, ${address.state} ${address.postalCode}`,
    address.country,
  ];
}

const hasPhone = business.contact.phone.verified;
const hasEmail = business.contact.email.verified;
const hasWhatsApp = business.contact.whatsapp.verified;
export { hasPhone, hasEmail, hasWhatsApp };

/**
 * True once any contact channel + a street address are verified. Until then,
 * sections that need real contact details render a clearly-marked
 * placeholder instead of publishing invented information.
 */
export const hasVerifiedContact =
  (hasPhone || hasEmail || hasWhatsApp) && business.address.streetVerified;

export function phoneHref(): string {
  return `tel:${business.contact.phone.tel}`;
}

/**
 * Returns the WhatsApp deep link, or `null` until the WhatsApp number is
 * verified (so placeholder numbers are never emitted as real links).
 */
export function whatsappHref(message?: string): string | null {
  if (!hasWhatsApp) return null;
  const base = `https://wa.me/${business.contact.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Returns the email link, or `null` until the email is verified (so a
 * placeholder address is never emitted as a real link).
 */
export function mailtoHref(subject?: string, body?: string): string | null {
  if (!hasEmail) return null;
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${business.contact.email.value}${query ? `?${query}` : ""}`;
}

/** Common enquiry message used by WhatsApp and email CTAs. */
export function defaultEnquiryMessage(requirement?: string): string {
  const lines = [
    `Hello ${business.name},`,
    requirement
      ? `I would like to enquire about: ${requirement}.`
      : "I would like to make an enquiry about an industrial product requirement.",
    "Please share availability and pricing.",
  ];
  return lines.join("\n");
}