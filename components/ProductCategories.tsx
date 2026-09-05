import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { productCategories } from "@/lib/products";
import { defaultEnquiryMessage, whatsappHref } from "@/lib/business";

type CategoryIcon = {
  [slug: string]: ReactNode;
};

function BearingsIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="24" cy="24" r="19" />
      <circle cx="24" cy="24" r="9" />
      <circle cx="24" cy="24" r="2" fill="currentColor" stroke="none" />
      <path d="M24 5v0" />
      <path d="M42 24h2M24 43v0M4 24h2M24 5l2 2M38 10l2 2M38 38l2 2M24 5l-2 2M10 10l-2 2M10 38l-2 2" />
    </svg>
  );
}

function ConveyorIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="14" cy="30" r="7" />
      <circle cx="34" cy="30" r="7" />
      <circle cx="24" cy="18" r="5" />
      <path d="M14 30h20" />
      <path d="M12 34 24 18M36 34 24 18" />
      <circle cx="24" cy="42" r="5" />
      <path d="M14 37V42M34 37v0" />
    </svg>
  );
}

function TransmissionIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="24" cy="24" r="8" />
      <circle cx="24" cy="24" r="3" fill="currentColor" stroke="none" />
      <circle cx="24" cy="24" r="15" strokeDasharray="3 4" />
      <path d="M24 9v-4M39 24h4M24 39v4M9 24H5" />
    </svg>
  );
}

function SealsIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="24" cy="24" r="13" />
      <circle cx="24" cy="24" r="6" strokeDasharray="3 4" />
      <path d="M24 11v0M37 24h2M24 37v0M9 24h2" />
    </svg>
  );
}

function OringIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="24" cy="24" r="17" />
      <circle cx="24" cy="24" r="11" />
    </svg>
  );
}

function ToolsIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="30" cy="18" r="8" />
      <circle cx="30" cy="18" r="2.5" />
      <path d="M6 32v4M6 32V22a3 3 0 0 1 3 0l6 4" />
      <path d="M6 36l8 4M14 26l8-3" />
    </svg>
  );
}

const categoryIcons: CategoryIcon = {
  bearings: <BearingsIcon />,
  "conveyor-belts": <ConveyorIcon />,
  "power-transmission": <TransmissionIcon />,
  "oil-hydraulic-seals": <SealsIcon />,
  "o-rings": <OringIcon />,
  "tools-hydraulic-equipment": <ToolsIcon />,
};

export default function ProductCategories({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section border-t border-line bg-surface" aria-labelledby="product-categories-heading">
      <div className="container-site">
        {heading && (
          <div className="max-w-2xl">
            <span className="eyebrow">What we supply</span>
            <h2
              id="product-categories-heading"
              className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl"
            >
              Product categories
            </h2>
            <p className="lead mt-4">
              An overview of the industrial products MH Traders trades in. For
              specific sizes, brands or quantities, send us your requirement.
            </p>
          </div>
        )}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((category) => (
            <article
              key={category.slug}
              className="card group flex flex-col overflow-hidden"
            >
              <Link
                href={`/products#${category.slug}`}
                className="relative block aspect-[4/3] overflow-hidden"
                aria-hidden="true"
                tabIndex={-1}
              >
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 ring-1 ring-inset ring-ink/5" aria-hidden="true" />
              </Link>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-3">
                  <span className="text-brand-700">{categoryIcons[category.slug]}</span>
                  <h3 className="font-serif text-xl tracking-tight text-ink">
                    {category.name}
                  </h3>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  {category.summary}
                </p>
                {category.examples.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                    {category.examples.map((example) => (
                      <li
                        key={example}
                        className="text-xs font-medium uppercase tracking-wide text-ink-faint"
                      >
                        {example}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 flex flex-col gap-2">
                  <Link
                    href={`/products#${category.slug}`}
                    className="text-link inline-flex items-center gap-1.5 text-sm"
                  >
                    View {category.name.toLowerCase()}
                    <span aria-hidden="true">→</span>
                  </Link>
                  {whatsappHref(defaultEnquiryMessage(category.name)) ? (
                    <a
                      href={
                        whatsappHref(defaultEnquiryMessage(category.name)) as string
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      Enquire Now
                    </a>
                  ) : (
                    <Link href="/contact" className="btn btn-primary btn-sm">
                      Enquire Now
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}