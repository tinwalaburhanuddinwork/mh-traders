import { industries } from "@/lib/industries";

export default function IndustriesSection() {
  return (
    <section className="section border-t border-line bg-surface" aria-labelledby="industries-heading">
      <div className="container-site">
        <div className="max-w-2xl">
          <span className="eyebrow">Industries &amp; applications</span>
          <h2
            id="industries-heading"
            className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl"
          >
            Where our products are used
          </h2>
          <p className="lead mt-4">
            The bearings, belts and components we supply are used across a
            range of industrial and commercial settings.
          </p>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
          {industries.map((industry) => (
            <li
              key={industry.name}
              className="flex items-center justify-between bg-surface px-6 py-5"
            >
              <span className="font-medium text-ink">{industry.name}</span>
              {industry.example && (
                <span className="rounded-full border border-line px-2.5 py-0.5 text-[0.7rem] font-medium uppercase tracking-wide text-ink-faint">
                  Example
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}