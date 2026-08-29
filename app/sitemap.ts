import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/business";
import { pageSeo } from "@/lib/seo";

/**
 * Sitemap generated automatically from the page SEO registry. Adding a page
 * to `pageSeo` in lib/seo.ts (or to pageSeo-returning pages) updates this
 * automatically. Indexable pages only.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return pageSeo.map((page) => ({
    url: absoluteUrl(page.href),
    lastModified: new Date(),
    changeFrequency: page.href === "/" ? "weekly" : "monthly",
    priority: page.href === "/" ? 1 : 0.8,
  }));
}