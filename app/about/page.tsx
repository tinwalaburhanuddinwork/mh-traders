import Image from "next/image";
import { buildMetadata, getPageSeo } from "@/lib/seo";
import { business, businessLocationLine } from "@/lib/business";
import { productCategories } from "@/lib/products";
import CTA from "@/components/CTA";

const seo = getPageSeo("/about");

export const metadata = buildMetadata(seo);

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-site py-16 md:py-20">
          <span className="eyebrow">About {business.name}</span>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            An established industrial trading firm serving Kolkata for over{" "}
            {business.experienceLabel}
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
              Shopfront, not showroom
            </h2>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-lg border border-line bg-surface">
              <Image
                src="/images/products/skf-bearing-stock.jpg"
                alt="Genuine SKF ball bearing boxes in stock at MH Traders"
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover"
              />
              <span
                className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-ink/5"
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="space-y-5 leading-relaxed text-ink-soft">
            <p>
              {business.name} is a trading business based in{" "}
              {businessLocationLine()}. Since {business.foundingYear}, we have
              been buying and supplying industrial products — chiefly bearings,
              conveyor belts, power transmission items and related components —
              to businesses that need them.
            </p>
            <p>
              Because we are traders rather than manufacturers, our value is in
              knowing products and knowing how to source them. When a customer
              tells us what they need — a bearing size, a belt specification,
              a component for a machine — we find the right product and get it
              to them.
            </p>
            <p>
              Our customers are engineering firms, manufacturing units,
              workshops and maintenance teams across Kolkata and beyond. They
              come back because they get a straight answer and dependable
              supply, year after year.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <span className="eyebrow">What we trade in</span>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink">
              Our product lines
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {productCategories.map((category) => (
              <div key={category.slug} className="card p-6">
                <h3 className="font-serif text-lg font-semibold text-ink">
                  {category.name}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {category.examples.map((example) => (
                    <li
                      key={example}
                      className="flex items-center gap-2 text-sm text-ink-soft"
                    >
                      <span aria-hidden="true" className="text-brand-700">
                        •
                      </span>
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <span className="eyebrow">Find us</span>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink">
                Our premises
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
                We trade from our premises on {business.address.street},{" "}
                {business.address.city}. Call ahead before visiting so the
                right person is available to help with your requirement.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <figure className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-surface">
                <Image
                  src="/images/about/mh-traders-shopfront-signboard-strand-road-kolkata.jpg"
                  alt="M. H. Traders shopfront signboard on Strand Road, Kolkata"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/5" aria-hidden="true" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-ink/70 px-3 py-2 text-xs text-canvas">
                  Shopfront signboard, Strand Road
                </figcaption>
              </figure>
              <figure className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-surface">
                <Image
                  src="/images/about/mh-traders-godown-warehouse-sign.jpg"
                  alt="M. H. Traders godown and warehouse sign"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/5" aria-hidden="true" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-ink/70 px-3 py-2 text-xs text-canvas">
                  Godown &amp; warehouse
                </figcaption>
              </figure>
              <figure className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-surface">
                <Image
                  src="/images/about/mh-traders-company-pamphlet.jpg"
                  alt="M. H. Traders company pamphlet for bearings and industrial products"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/5" aria-hidden="true" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-ink/70 px-3 py-2 text-xs text-canvas">
                  Company pamphlet
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
              The value we bring
            </h2>
          </div>
          <div className="space-y-5 leading-relaxed text-ink-soft">
            <p>
              Three decades of trading has taught us two things that matter to
              industrial buyers: the right product, and the right help finding
              it. Industrial spares are not impulse purchases — they are
              specified by size, rating and application. Getting that right
              saves a business downtime and money.
            </p>
            <p>
              We are not a large corporation, and we do not hide behind
              automated ordering. If you send us your requirement, a person
              who knows the products will come back to you with availability
              and a price. That is how we have stayed in business since 1993.
            </p>
          </div>
        </div>
      </section>

      <CTA
        title="Send us your industrial requirement."
        subtitle="Describe what you need — a bearing size, a belt, a component — and we will come back to you with availability and a quote."
      />
    </>
  );
}