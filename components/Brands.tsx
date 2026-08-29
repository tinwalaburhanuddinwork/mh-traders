import Image from "next/image";
import { brandLines } from "@/lib/brands";

export default function Brands({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section border-t border-line bg-surface" aria-labelledby="brands-heading">
      <div className="container-site">
        {heading && (
          <div className="max-w-2xl">
            <span className="eyebrow">Brands we handle</span>
            <h2
              id="brands-heading"
              className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl"
            >
              Established industrial brands
            </h2>
            <p className="lead mt-4">
              We supply genuine products of these well-known bearing and
              belting manufacturers. Ask us for a specific brand — if it is
              not listed, we may still be able to source it.
            </p>
          </div>
        )}

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {brandLines.map((line) => (
            <div key={line.slug}>
              <h3 className="border-b border-line pb-3 font-serif text-xl tracking-tight text-ink">
                {line.name}
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {line.brands.map((brand) =>
                  brand.logo ? (
                    <span
                      key={brand.name}
                      title={brand.note}
                      className="flex h-16 items-center justify-center rounded-md border border-line bg-canvas px-4"
                    >
                      <Image
                        src={brand.logo.src}
                        alt={brand.logo.alt}
                        width={480}
                        height={200}
                        className="h-9 w-auto max-w-full object-contain opacity-75 grayscale transition-opacity duration-300 hover:opacity-100"
                      />
                    </span>
                  ) : (
                    <span
                      key={brand.name}
                      title={brand.note}
                      className="inline-flex min-h-16 items-center justify-center gap-2.5 rounded-md border border-line bg-canvas px-3 py-2 text-center"
                    >
                      <span>
                        <span className="block text-sm font-semibold text-ink">
                          {brand.name}
                        </span>
                        <span className="block text-[0.7rem] uppercase tracking-wide text-ink-faint">
                          {brand.origin}
                        </span>
                      </span>
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-ink-faint">
          Logos are shown for identification only; MH Traders sells genuine
          products from these manufacturers.
        </p>
      </div>
    </section>
  );
}