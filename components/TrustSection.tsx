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
    <section
      className="border-y border-line bg-surface"
      aria-label="Company highlights"
    >
      <div className="container-site container-site--compact grid grid-cols-1 gap-px overflow-hidden bg-line sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <div
            key={item.value}
            className="flex flex-col justify-center bg-surface px-5 py-8 sm:px-8 sm:py-9 md:px-10 md:py-10"
          >
            <p className="font-serif text-[1.4rem] font-semibold leading-tight tracking-tight text-ink text-balance md:text-[1.75rem]">
              {item.value}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft text-pretty">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}