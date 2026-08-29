import type { Metadata } from "next";
import { absoluteUrl, business, businessLocationLine } from "./business";

/** Single source of truth for page SEO. The sitemap derives from this list. */
export type PageSeo = {
  href: string;
  title: string;
  description: string;
};

export const pageSeo: PageSeo[] = [
  {
    href: "/",
    title:
      "Industrial Bearings & Conveyor Products Supplier in Kolkata | MH Traders",
    description:
      "MH Traders is a Kolkata-based industrial trading firm with 33+ years of experience supplying ball bearings, conveyor belts and power transmission products to businesses.",
  },
  {
    href: "/about",
    title: "About MH Traders | Industrial Trading Company in Kolkata since 1993",
    description:
      "MH Traders has been trading industrial bearings, conveyor belts and related components from Kolkata since 1993, serving engineering, manufacturing and maintenance customers.",
  },
  {
    href: "/products",
    title: "Products — Bearings, Conveyor Belts & Power Transmission | MH Traders",
    description:
      "Overview of the product categories MH Traders supplies: industrial and ball bearings, conveyor belts, power transmission products and related industrial components in Kolkata.",
  },
  {
    href: "/contact",
    title: "Contact MH Traders in Kolkata | Call, WhatsApp or Email",
    description:
      "Get in touch with MH Traders in Kolkata for bearings, conveyor belts and industrial product requirements. Phone, WhatsApp, email, address, hours and map.",
  },
];

export function getPageSeo(href: string): PageSeo {
  const page = pageSeo.find((entry) => entry.href === href) ?? pageSeo[0];
  return page;
}

const siteName = `${business.name} | ${business.tagline}`;

export function buildMetadata(page: PageSeo): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: absoluteUrl(page.href) },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      url: absoluteUrl(page.href),
      title: page.title,
      description: page.description,
      siteName,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  applicationName: business.name,
  authors: [{ name: business.name, url: absoluteUrl("/") }],
  creator: business.name,
  publisher: business.name,
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "website",
    siteName,
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/* Structured data ---------------------------------------------------- */

const DAY_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

/** Expand a display range such as "Monday – Saturday" into a day list. */
function expandDayRange(days: string): string[] {
  const trimmed = days.trim();
  if (!trimmed.includes("–")) return [trimmed];
  const [from, to] = trimmed.split("–").map((d) => d.trim());
  const start = DAY_ORDER.indexOf(from as (typeof DAY_ORDER)[number]);
  const end = DAY_ORDER.indexOf(to as (typeof DAY_ORDER)[number]);
  if (start === -1 || end === -1) return [trimmed];
  const slice =
    start <= end
      ? DAY_ORDER.slice(start, end + 1)
      : [...DAY_ORDER.slice(start), ...DAY_ORDER.slice(0, end + 1)];
  return [...slice];
}

/** Convert display "9:00 PM" / "9:00 AM" into 24h "21:00". */
function to24h(time: string): string {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return time.replace(/[^0-9:]/g, "");
  const [, h, m, meridiem] = match;
  let hour = Number(h);
  const minute = Number(m);
  if (meridiem?.toUpperCase() === "PM" && hour < 12) hour += 12;
  if (meridiem?.toUpperCase() === "AM" && hour === 12) hour = 0;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function localBusinessJsonLd() {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    addressCountry: business.address.countryCode,
  };
  // Only publish a street address / postal code once verified.
  if (business.address.streetVerified) {
    address.streetAddress = business.address.street;
    address.postalCode = business.address.postalCode;
  }

  const geo =
    business.map.latitude !== null && business.map.longitude !== null
      ? {
          "@type": "GeoCoordinates" as const,
          latitude: business.map.latitude,
          longitude: business.map.longitude,
        }
      : undefined;

  const hours = business.openingHours
    .filter((slot) => slot.hours !== "Closed")
    .map((slot) => {
      const [opens, closes] = slot.hours.split(" – ").map(to24h);
      return {
        "@type": "OpeningHoursSpecification" as const,
        dayOfWeek: expandDayRange(slot.days),
        opens,
        closes,
      };
    });

  // Opening hours are only published once real, verified details are set
  // (the same flag that gates the street address).
  const hoursVerified = business.address.streetVerified;

  // Schema fields are published only when the underlying data is verified.
  const telephone = business.contact.phone.verified
    ? business.contact.phone.tel
    : undefined;
  const email = business.contact.email.verified
    ? business.contact.email.value
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${absoluteUrl("/")}#business`,
    name: business.name,
    legalName: business.legalName,
    description: business.description,
    url: absoluteUrl("/"),
    foundingDate: String(business.foundingYear),
    image: [absoluteUrl("/opengraph-image")],
    logo: absoluteUrl("/icon.svg"),
    address,
    ...(telephone ? { telephone } : {}),
    ...(email ? { email } : {}),
    ...(geo ? { geo } : {}),
    ...(hours.length && hoursVerified
      ? { openingHoursSpecification: hours }
      : {}),
    areaServed: businessLocationLine(),
    ...(telephone
      ? {
          contactPoint: {
            "@type": "ContactPoint" as const,
            telephone,
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["en"],
          },
        }
      : {}),
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    url: absoluteUrl("/"),
    name: business.name,
    description: business.description,
    publisher: { "@id": `${absoluteUrl("/")}#business` },
    inLanguage: "en-IN",
  };
}