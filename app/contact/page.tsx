import { buildMetadata, getPageSeo, faqJsonLd, faqItems, breadcrumbJsonLd } from "@/lib/seo";
import { business, businessLocationLine } from "@/lib/business";
import GoogleMap from "@/components/GoogleMap";
import EnquiryForm from "@/components/EnquiryForm";
import ContactInfo from "@/components/ContactInfo";
import { MapPinIcon, ClockIcon } from "@/components/icons";

const seo = getPageSeo("/contact");

export const metadata = buildMetadata(seo);

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd("/contact", "Contact")),
        }}
      />
      <section className="border-b border-line">
        <div className="container-site py-16 md:py-20">
          <span className="eyebrow">Contact</span>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Get in touch with {business.name}
          </h1>
          <p className="lead mt-5 max-w-2xl">
            Based in {businessLocationLine()}. Call, WhatsApp, email or visit —
            and tell us what industrial product you need.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-8 lg:grid-cols-2 lg:items-start">
          {/* Contact details */}
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="card p-6 sm:col-span-2">
                <ContactInfo />
              </div>
              <div className="card p-6">
                <div className="flex items-start gap-4">
                  <span className="text-brand-700">
                    <ClockIcon size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">
                      Hours
                    </p>
                    <ul className="mt-1 space-y-0.5">
                      {business.openingHours.map((slot) => (
                        <li key={slot.days} className="text-sm text-ink">
                          <span className="text-ink-soft">{slot.days}:</span>{" "}
                          {slot.hours}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="card p-6 sm:col-span-2">
                <div className="flex items-start gap-4">
                  <span className="text-brand-700">
                    <MapPinIcon size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">
                      Address
                    </p>
                    <address className="mt-1 not-italic leading-relaxed text-ink">
                      {business.address.street} <br />
                      {business.address.city}, {business.address.state}{" "}
                      {business.address.postalCode}
                      <br />
                      {business.address.country}
                    </address>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry form */}
          <div>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="section border-t border-line pt-12">
        <div className="container-site">
          <GoogleMap />
        </div>
      </section>

      <section className="section border-t border-line pt-12">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <span className="eyebrow">Help</span>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink">
              Frequently asked questions
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
              Quick answers before you contact us. For anything specific,
              call, WhatsApp or email and we will help with availability and
              pricing.
            </p>
          </div>
          <div className="divide-y divide-line">
            {faqItems.map((faq) => (
              <details
                key={faq.question}
                className="group py-5"
                open={false}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-brand-700 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}