import Link from "next/link";
import { business, businessLocationLine } from "@/lib/business";

export default function AboutSection() {
  return (
    <section className="section">
      <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div>
          <span className="eyebrow">About MH Traders</span>
          <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
            An established industrial trading business in Kolkata
          </h2>
        </div>
        <div className="space-y-5 leading-relaxed text-ink-soft">
          <p>
            MH Traders has been trading industrial products for{" "}
            {business.experienceLabel}. For more than three decades we have
            supplied bearings, conveyor belts and related components to
            engineering, manufacturing and maintenance businesses.
          </p>
          <p>
            We are an established trading business based in{" "}
            {businessLocationLine()}, built on product knowledge, dependable
            supply and straightforward service. When you contact us, you speak
            to a person who understands industrial requirements — not an
            anonymous online store.
          </p>
          <Link href="/about" className="text-link inline-flex items-center gap-1.5">
            More about MH Traders
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}