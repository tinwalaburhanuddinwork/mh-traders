const reasons = [
  {
    title: "33+ Years of Experience",
    body: "Long-standing experience in industrial trading, with a track record that goes back to 1993.",
  },
  {
    title: "Product Knowledge",
    body: "A practical understanding of industrial bearing and conveyor requirements, not just a catalogue.",
  },
  {
    title: "Business-to-Business Focus",
    body: "Built around the needs of engineering, manufacturing and maintenance customers.",
  },
  {
    title: "Straight to the Point",
    body: "Tell us what you need and we will source it — no pushy sales, no online-store runaround.",
  },
];

export default function WhyMH() {
  return (
    <section className="section" aria-labelledby="why-mh-heading">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <span className="eyebrow">Why MH Traders</span>
            <h2
              id="why-mh-heading"
              className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl"
            >
              Why work with an established trading firm
            </h2>
            <p className="lead mt-4 max-w-md">
              When you need an industrial product in a hurry, knowing who to
              ask matters. That is what we have been doing for decades.
            </p>
          </div>
          <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div key={reason.title} className="border-t border-line pt-5">
                <dt className="font-serif text-lg font-semibold tracking-tight text-ink">
                  {reason.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {reason.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}