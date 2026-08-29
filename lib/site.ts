import { productCategories } from "./products";

export type SiteRoute = {
  href: string;
  label: string;
  description?: string;
};

/**
 * Primary navigation — the header, footer and sitemap all derive from this
 * list. Add a new top-level page here and it appears in the nav, footer and
 * /sitemap.xml automatically.
 */
export const siteNavigation: SiteRoute[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

/** Footer product links point at anchored category sections on /products. */
export const footerProductLinks = productCategories.map((category) => ({
  href: `/products#${category.slug}`,
  label: category.name,
}));

/** `true` if a route is the current page. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}