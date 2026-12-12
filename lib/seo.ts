import type { Metadata } from "next";
import { absoluteUrl, business, businessLocationLine } from "./business";
import { productCategories } from "./products";

/** Single source of truth for page SEO. The sitemap derives from this list. */
export type PageSeo = {
  href: string;
  title: string;
  description: string;
  /** Real photo used as the social/OG share image for this page. */
  ogImage?: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
};

export const pageSeo: PageSeo[] = [
  {
    href: "/",
    title: "Bearings, Conveyor Belts & Seals Supplier in Kolkata | MH Traders",
    description:
      "MH Traders supplies genuine SKF bearings, conveyor belts, oil & hydraulic seals, O-rings, couplings and hydraulic pullers in Kolkata. Call +91 98304 51242.",
    ogImage: {
      url: "/images/products/rubber-conveyor-belt-roll.jpg",
      width: 1280,
      height: 960,
      alt: "Roll of rubber conveyor belting supplied by MH Traders, Kolkata",
    },
  },
  {
    href: "/about",
    title: "About MH Traders | Bearings & Industrial Trading since 1993",
    description:
      "MH Traders has traded bearings, conveyor belts, seals and related components in Kolkata since 1993 — serving crusher, brick plant and rice mill industries.",
    ogImage: {
      url: "/images/about/mh-traders-shopfront-signboard-strand-road-kolkata.jpg",
      width: 1040,
      height: 780,
      alt: "M. H. Traders shopfront signboard, Strand Road, Kolkata",
    },
  },
  {
    href: "/products",
    title: "Products — Bearings, Belts, Seals & Couplings | MH Traders",
    description:
      "MH Traders supplies SKF ball bearings, rubber conveyor belts, couplings, oil & hydraulic seals, O-rings and hydraulic pullers in Kolkata. See real stock photos.",
    ogImage: {
      url: "/images/products/flexible-shaft-couplings-elastomeric-spiders.jpg",
      width: 720,
      height: 721,
      alt: "Flexible shaft couplings with elastomeric spider inserts",
    },
  },
  {
    href: "/contact",
    title: "Contact MH Traders in Kolkata — Call, WhatsApp or Email",
    description:
      "Contact MH Traders, Kolkata for bearings, belts, seals and industrial products. Phone +91 98304 51242, WhatsApp, email, map and open Mon-Sat 9am-9pm.",
    ogImage: {
      url: "/images/about/mh-traders-company-pamphlet.jpg",
      width: 1600,
      height: 1200,
      alt: "M. H. Traders company pamphlet showing SKF and HCH products",
    },
  },
  {
    href: "/privacy-policy",
    title: "Privacy Policy | MH Traders",
    description:
      "Privacy Policy for the Service, including how personal information is collected, used, shared, retained, and how to request deletion.",
  },
  {
    href: "/data-deletion",
    title: "Data Deletion Instructions | MH Traders",
    description:
      "Instructions for requesting deletion of personal information associated with the Service.",
  },
];

export function getPageSeo(href: string): PageSeo {
  const page = pageSeo.find((entry) => entry.href === href) ?? pageSeo[0];
  return page;
}

const siteName = `${business.name} | ${business.tagline}`;

export function buildMetadata(page: PageSeo): Metadata {
  const ogImage = page.ogImage
    ? [
        {
          url: absoluteUrl(page.ogImage.url),
          width: page.ogImage.width,
          height: page.ogImage.height,
          alt: page.ogImage.alt,
        },
      ]
    : undefined;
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
      ...(ogImage ? { images: ogImage } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      ...(ogImage ? { images: ogImage } : {}),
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
    logo: absoluteUrl("/images/logo/mh-traders-logo.png"),
    address,
    ...(telephone ? { telephone } : {}),
    ...(email ? { email } : {}),
    ...(geo ? { geo } : {}),
    ...(hours.length && hoursVerified
      ? { openingHoursSpecification: hours }
      : {}),
    areaServed: businessLocationLine(),
    // Industrial trader: moderate price band; INR is the operating currency.
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Industrial products supplied by MH Traders",
      itemListElement: productCategories.map((category) => ({
        "@type": "OfferCatalog",
        name: category.name,
        description: category.summary,
        image: absoluteUrl(category.image),
      })),
    },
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

/** ItemList / Product schema for the products page. */
export function productCategoriesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Product categories at MH Traders",
    description: business.description,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: productCategories.length,
    itemListElement: productCategories.map((category, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: category.name,
        description: category.summary,
        image: absoluteUrl(category.image),
        brand: { "@type": "Brand", name: business.name },
      },
    })),
  };
}

/** FAQPage schema for the contact page FAQ. */
export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/** BreadcrumbList schema: Home > page. */
export function breadcrumbJsonLd(href: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: absoluteUrl(href),
      },
    ],
  };
}

/** Visible FAQ list (contact page) — keep answers factual. */
export const faqItems: { question: string; answer: string }[] = [
  {
    question: "Do you supply genuine SKF bearings?",
    answer:
      "Yes. MH Traders stocks and supplies genuine SKF ball bearings in original boxes, including deep-groove types such as the 6205-2Z and double-row types such as the 4204-2Z.",
  },
  {
    question: "Do you only sell bearings and conveyor belts?",
    answer:
      "No. Alongside bearings and conveyor belts we also supply oil seals, hydraulic seals, O-rings, flexible couplings with elastomeric spiders, V-belts and hydraulic puller equipment — plus general-order industrial supplies on request.",
  },
  {
    question: "Where is MH Traders located and when are you open?",
    answer: `${business.name} operates from Strand Road, Kolkata and is open Monday to Saturday, 9:00 am to 9:00 pm (closed Sundays).`,
  },
  {
    question: "How do I send a product requirement and get a price?",
    answer:
      "Call +91 98304 51242, WhatsApp the same number, email inquiry@mhtraders.in or use the enquiry form on this page with the bearing size, belt specification or item you need. We reply with availability and pricing.",
  },
];