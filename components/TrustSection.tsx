import { business } from "@/lib/business";

const highlights = [
  {
    value: business.experienceLabel,
    label: "Serving industrial customers since 1993.",
  },
  {
    value: "Industrial",
    label: "Bearings, conveyor belts and related products.",
  },
  {
    value: business.address.city + " Based",
    label: "Serving businesses locally and beyond.",
  },
  {
    value: "Reliable Sourcing",
    label: "Helping you find the right product, quickly.",
  },
];

export default function TrustSection() {
  return (
    <section className="border-b border-line bg-surface" aria-label="Company highlights">
      <div className="container-site grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.value} className="bg-surface px-2 py-8 md:py-10">
            <p className="font-serif text-2xl font-semibold tracking-tight text-ink md:text-[1.7rem]">
              {item.value}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}