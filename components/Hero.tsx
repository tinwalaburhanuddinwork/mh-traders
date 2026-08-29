import Link from "next/link";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import {
  business,
  phoneHref,
  whatsappHref,
  defaultEnquiryMessage,
  hasPhone,
} from "@/lib/business";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="container-site py-16 md:py-24 lg:py-28">
        <div className="max-w-3xl">
          <span className="eyebrow">{business.name}</span>
          <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            Industrial Bearings &amp; Conveyor Products Supplier in {business.address.city}
          </h1>
          <p className="lead mt-6 max-w-2xl">
            With over {business.experienceLabel.toLowerCase().replace("+", " ")}{" "}
            experience, MH Traders supplies bearings, conveyor belts and
            related industrial products to businesses across Kolkata and
            beyond. Tell us what you need and we will source it.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/contact" className="btn btn-primary">
              Request an Enquiry
            </Link>
            {hasPhone && (
              <a href={phoneHref()} className="btn btn-secondary">
                <PhoneIcon size={18} />
                Call Us
              </a>
            )}
            {business.contact.whatsapp.verified && (
              <a
                href={whatsappHref(defaultEnquiryMessage()) as string}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <WhatsAppIcon size={18} />
                WhatsApp Us
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}