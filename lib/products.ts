/**
 * Product categories for MH Traders.
 *
 * Categories exist as structured data (not JSX) so they can drive the
 * home page, the /products page, the footer, and later be expanded into
 * real category/SEO pages at /products/:slug without changing the UI.
 *
 * Keep descriptions factual. When adding deeper products later, extend
 * this file (or replace it with CMS/database content) under the same shape:
 *   slug → /products/bearings
 *   product → /products/bearings/6205
 */

export type ProductCategory = {
  slug: string;
  name: string;
  /** One-line summary used in compact listings. */
  summary: string;
  /** Longer description used on the products page. */
  description: string;
  /** Example product families — indicative, not a full catalogue. */
  examples: string[];
};

export const productCategories: ProductCategory[] = [
  {
    slug: "bearings",
    name: "Bearings",
    summary:
      "Ball bearings and other industrial bearing products for standard and replacement requirements.",
    description:
      "MH Traders supplies ball bearings and related industrial bearing products. Whether you need a standard replacement size or a requirement for production and maintenance, we help you source the right bearing and get it to you quickly.",
    examples: ["Ball bearings", "Roller bearings", "Industrial bearings"],
  },
  {
    slug: "conveyor-belts",
    name: "Conveyor Belts",
    summary:
      "Conveyor and material-handling belts for moving, transport and production lines.",
    description:
      "We supply conveyor belts and material-handling belts used across factories, production lines and material-handling systems. Tell us your belt type, width and working conditions and we will help source it.",
    examples: ["Conveyor belts", "Material-handling belts"],
  },
  {
    slug: "power-transmission",
    name: "Power Transmission",
    summary:
      "Related transmission products such as pulleys, v-belts and couplings.",
    description:
      "Alongside bearings and belts, we supply related power transmission components that keep machinery running — pulleys, v-belts, chains, couplings and similar transmission spares are all part of what we trade in.",
    examples: ["V-belts", "Pulleys", "Chains", "Couplings"],
  },
  {
    slug: "other-industrial-components",
    name: "Other Industrial Components",
    summary:
      "Additional industrial spares and components supplied by MH Traders.",
    description:
      "As an established industrial trading business, we also handle related components and spares that industrial customers regularly need. If you are not sure whether we can supply an item, ask us — if it is within our line, we will quote it.",
    examples: ["Industrial spares", "Seals", "Fasteners"],
  },
];

export function getCategory(slug?: string): ProductCategory | undefined {
  if (!slug) return undefined;
  return productCategories.find((category) => category.slug === slug);
}