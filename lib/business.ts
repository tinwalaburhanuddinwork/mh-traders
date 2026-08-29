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
    "MH Traders is a Kolkata-based industrial trading firm supplying bearings, conveyor belts and related power transmission products to business customers since 1993.",

  address: {
    // TODO: Replace with verified street address.
    street: "Add street address in lib/business.ts",
    // Set to `true` once the street address and postal code are verified.
    streetVerified: false,
    city: "Kolkata",
    state: "West Bengal",
    postalCode: "700000", // TODO: Replace with verified postal code.
    country: "India",
    countryCode: "IN",
  },

  // TODO: Replace with verified contact details and set verified: true.
  contact: {
    phone: {
      // Display format (WhatsApp-style international) and dial format.
      display: "+91 98300 00000",
      tel: "+919830000000",
      verified: false,
    } satisfies PhoneField,
    whatsapp: {
      // Digits only, with country code, used for wa.me links.
      number: "919830000000",
      display: "+91 98300 00000",
      verified: false,
    } satisfies WhatsAppField,
    email: {
      value: "enquiries@mhtraders.in", // TODO: Replace with verified email.
      verified: false,
    } satisfies ContactField,
  },

  /**
   * Google Maps — leave empty until the exact location is known.
   * Do NOT invent coordinates.
   */
  map: {
    // TODO: Replace with verified embed URL (Google Maps → Share → Embed a map).
    embedUrl: "",
    // TODO: Replace with verified "View on Google Maps" link.
    directionsUrl: "",
    // TODO: Verify latitude / longitude before publishing schema data.
    latitude: null as number | null,
    longitude: null as number | null,
  },

  openingHours: [
    { days: "Monday – Saturday", hours: "9:00 AM – 7:00 PM" },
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