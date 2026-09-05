import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { buildMetadata, getPageSeo, productCategoriesJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { business } from "@/lib/business";
import { productCategories } from "@/lib/products";
import {
  whatsappHref,
  defaultEnquiryMessage,
  mailtoHref,
  hasWhatsApp,
  hasEmail,
} from "@/lib/business";
import CTA from "@/components/CTA";
import Brands from "@/components/Brands";
import { PhoneIcon, WhatsAppIcon, MailIcon } from "@/components/icons";

const seo = getPageSeo("/products");

export const metadata = buildMetadata(seo);

function CategoryIcon({ slug }: { slug: string }) {
  const icons: Record<string, ReactNode> = {
    bearings: (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="24" r="19" />
        <circle cx="24" cy="24" r="9" />
        <circle cx="24" cy="24" r="2" fill="currentColor" stroke="none" />
        <path d="M24 5v0" />
        <path d="M42 24h2M24 43v0M4 24h2M24 5l2 2M38 10l2 2M38 38l2 2M24 5l-2 2M10 10l-2 2M10 38l-2 2" />
      </svg>
    ),
    "conveyor-belts": (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="14" cy="30" r="7" />
        <circle cx="34" cy="30" r="7" />
        <circle cx="24" cy="18" r="5" />
        <path d="M14 30h20" />
        <path d="M12 34 24 18M36 34 24 18" />
      </svg>
    ),
    "power-transmission": (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="24" r="16" />
        <path d="M24 8v32" />
        <path d="M8 24h32" />
        <circle cx="24" cy="24" r="6" />
      </svg>
    ),
    "oil-hydraulic-seals": (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="24" r="13" />
        <circle cx="24" cy="24" r="6" strokeDasharray="3 4" />
        <path d="M24 11v0M37 24h2M24 37v0M9 24h2" />
      </svg>
    ),
    "o-rings": (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="24" r="17" />
        <circle cx="24" cy="24" r="11" />
      </svg>
    ),
    "tools-hydraulic-equipment": (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="30" cy="18" r="8" />
        <circle cx="30" cy="18" r="2.5" />
        <path d="M6 32v4M6 32V22a3 3 0 0 1 3 0l6 4" />
        <path d="M6 36l8 4M14 26l8-3" />
      </svg>
    ),
  };
  return <span className="text-brand-700">{icons[slug]}</span>;
}

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productCategoriesJsonLd()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd("/products", "Products")),
        }}
      />
      <section className="border-b border-line">
        <div className="container-site py-16 md:py-20">
          <span className="eyebrow">Products</span>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Bearings, conveyor belts, seals &amp; power transmission products
          </h1>
          <p className="lead mt-5 max-w-2xl">
            A high-level overview of what {business.name} supplies. These are
            the categories we trade in — tell us the specific product you need
            and we will source it.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <div className="space-y-6">
            {productCategories.map((category) => (
              <article
                key={category.slug}
                id={category.slug}
                className="card scroll-mt-24 overflow-hidden"
              >
                <div className="flex flex-col gap-0 md:flex-row md:items-stretch">
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden md:aspect-auto md:w-96">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 384px"
                      className="object-cover"
                    />
                    <span
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/5"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex-1 p-7 md:p-10">
                    <div className="flex items-center gap-3">
                      <span className="shrink-0 text-brand-700">
                        <CategoryIcon slug={category.slug} />
                      </span>
                      <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
                        {category.name}
                      </h2>
                    </div>
                    <p className="mt-3 leading-relaxed text-ink-soft">
                      {category.description}
                    </p>
                    {category.applications.length > 0 && (
                      <div className="mt-5">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                          Common uses
                        </h3>
                        <ul className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                          {category.applications.map((application) => (
                            <li
                              key={application}
                              className="flex items-center gap-2 text-sm text-ink-soft"
                            >
                              <span
                                aria-hidden="true"
                                className="text-brand-700"
                              >
                                •
                              </span>
                              {application}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {category.examples.length > 0 && (
                      <div className="mt-5">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                          Includes
                        </h3>
                        <ul className="mt-2 flex flex-wrap gap-2">
                          {category.examples.map((example) => (
                            <li
                              key={example}
                              className="rounded-full border border-line bg-canvas px-3 py-1 text-sm text-ink-soft"
                            >
                              {example}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <Link href="/contact" className="btn btn-primary btn-sm">
                        Request an Enquiry
                      </Link>
                      {hasWhatsApp && (
                        <a
                          href={whatsappHref(
                            defaultEnquiryMessage(category.name)
                          ) as string}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          <WhatsAppIcon size={16} />
                          WhatsApp
                        </a>
                      )}
                      {hasEmail && (
                        <a
                          href={mailtoHref(
                            `Enquiry: ${category.name}`,
                            defaultEnquiryMessage(category.name)
                          ) as string}
                          className="btn btn-secondary btn-sm"
                        >
                          <MailIcon size={16} />
                          Email
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                {category.gallery.length > 0 && (
                  <div className="border-t border-line p-7 md:p-10">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                      In stock today
                    </h3>
                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                      {category.gallery.map((photo) => (
                        <figure
                          key={photo.src}
                          className="relative aspect-[4/3] overflow-hidden rounded-md border border-line bg-surface"
                        >
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            className="object-cover"
                          />
                          <span
                            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/5"
                            aria-hidden="true"
                          />
                        </figure>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          <aside className="mt-10 rounded-lg border border-line bg-brand-50 p-7">
            <h2 className="font-serif text-xl tracking-tight text-ink">
              Don&apos;t see what you need?
            </h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
              These are categories, not a full catalogue. As an established
              trader, {business.name} handles many related products and sizes.
              If you have a specific item or specification, ask — it may well
              be within our line.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/contact" className="btn btn-primary btn-sm">
                <PhoneIcon size={16} />
                Get in Touch
              </Link>
              <Link href="/contact" className="text-link inline-flex items-center gap-1.5 text-sm self-start pt-2">
                View full contact details
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <Brands />

      <CTA />
    </>
  );
}