import GoogleMap from "./GoogleMap";
import ContactInfo from "./ContactInfo";
import { MapPinIcon, ClockIcon } from "./icons";
import {
  business,
  addressLines,
  businessLocationLine,
} from "@/lib/business";

export default function ContactSection() {
  const address = addressLines();

  return (
    <section className="section border-t border-line" aria-labelledby="contact-heading">
      <div className="container-site">
        <div className="max-w-2xl">
          <span className="eyebrow">Contact</span>
          <h2
            id="contact-heading"
            className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl"
          >
            Talk to a real person about your requirement
          </h2>
          <p className="lead mt-4">
            {business.name} is based in {businessLocationLine()}. Call,
            WhatsApp or email us — or visit us — about any industrial product
            you need.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-1 lg:grid-cols-1">
            <div className="card p-6">
              <ContactInfo />
            </div>

            <div className="card p-6">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 text-brand-700">
                  <MapPinIcon size={20} />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">
                    Address
                  </p>
                  <address className="mt-1 not-italic leading-relaxed text-ink">
                    {address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-4 border-t border-line pt-5">
                <span className="mt-0.5 text-brand-700">
                  <ClockIcon size={20} />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">
                    Business hours
                  </p>
                  <ul className="mt-1 space-y-1 leading-relaxed">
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
          </div>

          <div className="lg:col-span-2">
            <GoogleMap />
          </div>
        </div>
      </div>
    </section>
  );
}