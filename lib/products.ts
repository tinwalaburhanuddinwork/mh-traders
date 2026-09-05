/**
 * Product categories for MH Traders.
 *
 * Categories exist as structured data (not JSX) so they can drive the
 * home page, the /products page, the footer, and later be expanded into
 * real category/SEO pages at /products/:slug without changing the UI.
 *
 * Keep descriptions factual. Images are genuine photos of stock/product
 * supplied by the business (see /photos). Each category carries a gallery
 * of real photos. Extended with usage/applications data collected in
 * photos/photos.json.
 */

export type ProductImage = {
  src: string;
  alt: string;
};

export type ProductCategory = {
  slug: string;
  name: string;
  /** One-line summary used in compact listings. */
  summary: string;
  /** Longer description used on the products page. */
  description: string;
  /** Example product families — indicative, not a full catalogue. */
  examples: string[];
  /** Typical uses/applications, described factually at line level. */
  applications: string[];
  /** Main (hero) photo for the category. */
  image: string;
  imageAlt: string;
  /** Additional real photos of stock/products in this line. */
  gallery: ProductImage[];
};

export const productCategories: ProductCategory[] = [
  {
    slug: "bearings",
    name: "Bearings",
    summary:
      "Ball bearings and other industrial bearing products supplied from stock — including genuine SKF boxes.",
    description:
      "MH Traders supplies ball bearings and related industrial bearing products, including genuine SKF deep-groove and double-row ball bearings in retail cartons. Whether you need a standard replacement size or a requirement for production and maintenance, we help you source the right bearing and get it to you quickly.",
    examples: [
      "Deep groove ball bearings",
      "SKF 6205-2Z (25 mm bore)",
      "SKF 4204-2Z double-row",
      "Industrial bearings",
    ],
    applications: [
      "Pumps, gearboxes and compressors",
      "Electric motors and fans",
      "Conveyor and mill machinery",
      "Production and maintenance",
    ],
    image: "/images/products/skf-6205-2z-deep-groove-ball-bearing-boxes.jpg",
    imageAlt:
      "Stack of genuine SKF 6205-2Z deep groove ball bearing boxes in stock",
    gallery: [
      {
        src: "/images/products/skf-6205-2z-bearing-stock.jpg",
        alt: "SKF 6205-2Z deep groove ball bearing boxes in stock",
      },
      {
        src: "/images/products/skf-bearing-stock.jpg",
        alt: "Assorted SKF ball bearing stock on the shelf",
      },
      {
        src: "/images/products/skf-4204-2z-double-row-bearing-stock.jpg",
        alt: "SKF 4204-2Z double-row ball bearing boxes in stock",
      },
    ],
  },
  {
    slug: "conveyor-belts",
    name: "Conveyor Belts",
    summary:
      "Rubber conveyor belt rolls and material-handling components for factories, plants and mills.",
    description:
      "We supply conveyor belts and material-handling belts used across factories, production lines and material-handling systems — from single heavy-duty belt rolls to full stock. Alongside the belting we also handle related handling components such as polyurethane elevator buckets.",
    examples: [
      "Rubber conveyor belt rolls",
      "Heavy-duty textile-reinforced belts",
      "Elevator & handling buckets",
    ],
    applications: [
      "Bulk material handling",
      "Mining, cement and steel plants",
      "Aggregate and quarry conveying",
      "Factory and mill lines",
    ],
    image: "/images/products/rubber-conveyor-belt-roll.jpg",
    imageAlt:
      "Large roll of rubber conveyor belting secured in an industrial facility",
    gallery: [
      {
        src: "/images/products/conveyor-belt-rolls-stock.jpg",
        alt: "Conveyor belt rolls secured in stock",
      },
      {
        src: "/images/products/conveyor-belts-in-plant.jpg",
        alt: "Conveyor belt rolls in a manufacturing plant",
      },
      {
        src: "/images/products/pu-elevator-buckets-stack.jpg",
        alt: "Polyurethane elevator buckets stacked in stock",
      },
      {
        src: "/images/products/conveyor-belt-plant-supply.jpg",
        alt: "Conveyor belting handled at the manufacturing/plant end",
      },
    ],
  },
  {
    slug: "power-transmission",
    name: "Power Transmission",
    summary:
      "Couplings, elastomeric spider inserts and related transmission components.",
    description:
      "Alongside bearings and belts, we supply related power transmission components that keep machinery running — flexible shaft couplings with elastomeric spider inserts, v-belts, pulleys, chains and similar transmission spares are all part of what we trade in. The elastomer spider also absorbs shock and accommodates angular and parallel shaft misalignment.",
    examples: [
      "Flexible shaft couplings",
      "Elastomeric (spider) inserts",
      "PU coupling spiders",
      "V-belts, pulleys & chains",
    ],
    applications: [
      "Electric motors and pumps",
      "Gearboxes and compressors",
      "Blowers, fans and mixers",
      "Conveyor drives",
    ],
    image:
      "/images/products/flexible-shaft-couplings-elastomeric-spiders.jpg",
    imageAlt:
      "Assortment of flexible shaft couplings with elastomeric spider inserts",
    gallery: [
      {
        src: "/images/products/pu-coupling-spiders-stack.jpg",
        alt: "Polyurethane coupling spider inserts stacked in stock",
      },
    ],
  },
  {
    slug: "oil-hydraulic-seals",
    name: "Oil Seals & Hydraulic Seals",
    summary:
      "Rotary shaft oil seals and hydraulic rod, piston, wiper and DAS seals.",
    description:
      "We stock and supply sealing products for rotating and hydraulic applications — metal-cased rotary shaft oil seals for gearboxes and rotating machinery, plus polyurethane hydraulic seals, seal rings, wiper (scraper) seals and compact DAS-type piston seals for hydraulic cylinders and mobile machinery.",
    examples: [
      "Metal-cased oil seals",
      "Polyurethane hydraulic seals",
      "Hydraulic seal rings",
      "Wiper / scraper seals",
      "Compact DAS piston seals",
    ],
    applications: [
      "Hydraulic cylinders and jacks",
      "Construction and agricultural machinery",
      "Gearboxes and electric motors",
      "Industrial rotating equipment",
    ],
    image: "/images/products/polyurethane-hydraulic-oil-seals.jpg",
    imageAlt:
      "Blue polyurethane hydraulic oil seals in stock",
    gallery: [
      {
        src: "/images/products/hydraulic-seal-rings.jpg",
        alt: "Assorted hydraulic seal rings with different profiles",
      },
      {
        src: "/images/products/das-compact-hydraulic-piston-seals.jpg",
        alt: "Compact DAS hydraulic piston seals in stock",
      },
      {
        src: "/images/products/hydraulic-wiper-seals.jpg",
        alt: "Hydraulic wiper seals for cylinder rods",
      },
      {
        src: "/images/products/metal-cased-rotary-shaft-oil-seals.jpg",
        alt: "Metal-cased rotary shaft oil seals",
      },
    ],
  },
  {
    slug: "o-rings",
    name: "O-Rings & Elastomers",
    summary:
      "Viton (FKM) and silicone O-rings and elastomeric sealing rings.",
    description:
      "We supply elastomeric O-rings and sealing rings for general and specialised duty — Viton (FKM) O-rings for high-temperature and chemical-resistant sealing, and silicone O-rings where wide temperature tolerance, flexibility and clean-duty sealing are needed.",
    examples: ["Viton (FKM) O-rings", "Silicone O-rings"],
    applications: [
      "Fluid sealing and fittings",
      "High-temperature & chemical duty",
      "Clean / food-adjacent applications",
    ],
    image: "/images/products/viton-fkm-o-ring.jpg",
    imageAlt: "Viton (FKM) O-ring in stock",
    gallery: [
      {
        src: "/images/products/silicone-o-ring.jpg",
        alt: "Silicone O-ring in stock",
      },
    ],
  },
  {
    slug: "tools-hydraulic-equipment",
    name: "Tools & Hydraulic Equipment",
    summary:
      "Hydraulic puller kits and bearing/gear removal equipment.",
    description:
      "In line with our general-order supply role, we also handle tools and hydraulic equipment — hydraulic puller kits and branded 5-tonne hydraulic gear pullers such as the Pro-Cut 5-ton and VOLTZ YL-5T 3-jaw pullers used to remove bearings, gears, pulleys and sprockets from shafts.",
    examples: [
      "Hydraulic puller kits",
      "Pro-Cut 5-ton puller",
      "VOLTZ YL-5T 3-jaw puller",
      "Bearing separators",
    ],
    applications: [
      "Bearing / gear / pulley removal",
      "Workshop and maintenance",
      "Heavy equipment servicing",
    ],
    image: "/images/products/voltz-yl-5t-3-jaw-hydraulic-gear-puller.jpg",
    imageAlt:
      "VOLTZ YL-5T 5-ton 3-jaw hydraulic gear puller",
    gallery: [
      {
        src: "/images/products/hydraulic-bearing-puller-kit.jpg",
        alt: "Hydraulic bearing puller kit with ram and jaws",
      },
      {
        src: "/images/products/pro-cut-5-ton-hydraulic-puller.jpg",
        alt: "Pro-Cut 5-ton hydraulic puller",
      },
    ],
  },
];

export function getCategory(slug?: string): ProductCategory | undefined {
  if (!slug) return undefined;
  return productCategories.find((category) => category.slug === slug);
}