/**
 * Representative brands MH Traders supplies.
 * Split by product line (bearings / belting). Each brand carries a short
 * note as provided by the business. Add/logos later as needed.
 */

export type Brand = {
  name: string;
  origin: string;
  note: string;
  /** Logo image (free-licensed, see public/images/CREDITS.md). Absent → text badge. */
  logo?: { src: string; alt: string };
};

export type BrandLine = {
  slug: string;
  name: string;
  brands: Brand[];
};

export const brandLines: BrandLine[] = [
  {
    slug: "bearings",
    name: "Bearing brands",
    brands: [
      {
        name: "SKF",
        origin: "Sweden",
        note: "Major global market leader in standard and smart industrial bearings.",
        logo: { src: "/images/brands/skf.png", alt: "SKF logo" },
      },
      {
        name: "NSK",
        origin: "Japan",
        note: "High-speed, ultra-low friction ball bearings for general machinery.",
        logo: { src: "/images/brands/nsk.png", alt: "NSK logo" },
      },
      {
        name: "NTN",
        origin: "Japan",
        note: "Durable automotive and industrial bearings, including ceramic hybrids.",
        logo: { src: "/images/brands/ntn.png", alt: "NTN logo" },
      },
      {
        name: "FAG & INA",
        origin: "Germany",
        note: "Premium Schaeffler brands for heavy industrial and automotive applications.",
      },
      {
        name: "Timken",
        origin: "USA",
        note: "Robust tapered roller and heavy-duty mechanical bearings.",
        logo: { src: "/images/brands/timken.png", alt: "Timken logo" },
      },
      {
        name: "Koyo / JTEKT",
        origin: "Japan",
        note: "Automotive and industrial wheel applications.",
        logo: { src: "/images/brands/koyo.jpg", alt: "Koyo logo" },
      },
      {
        name: "Nachi-Fujikoshi",
        origin: "Japan",
        note: "Deep groove ball bearings and precision solutions for robotics.",
        logo: { src: "/images/brands/nachi-fujikoshi.png", alt: "Nachi-Fujikoshi logo" },
      },
    ],
  },
  {
    slug: "belting",
    name: "Conveyor belting brands",
    brands: [
      {
        name: "Dunlop Conveyor Belting",
        origin: "International",
        note: "Heavy-duty, abrasion-resistant industrial rubber conveyor belting.",
        logo: {
          src: "/images/brands/dunlop-goodyear.png",
          alt: "Dunlop logo",
        },
      },
      {
        name: "Goodyear Engineered Products",
        origin: "USA",
        note: "Robust rubber belt formulations and custom material handling solutions.",
      },
      {
        name: "Habasit",
        origin: "Switzerland",
        note: "Fabric and polymer belts for light-duty and hygiene-sensitive sectors.",
      },
      {
        name: "Ammeraal Beltech",
        origin: "Netherlands",
        note: "Engineered process and conveyor belts for food, packaging and textiles.",
      },
      {
        name: "Fenner CPI",
        origin: "UK",
        note: "Engineered transport and heavy industrial belting systems.",
      },
      {
        name: "Continental (ContiTech)",
        origin: "Germany",
        note: "Fabric and steel-cord conveyor belts for mining and manufacturing.",
        logo: { src: "/images/brands/continental.png", alt: "Continental logo" },
      },
    ],
  },
];