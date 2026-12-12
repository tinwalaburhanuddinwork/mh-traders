import Link from "next/link";
import Image from "next/image";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import {
  business,
  phoneHref,
  whatsappHref,
  defaultEnquiryMessage,
  hasPhone,
} from "@/lib/business";

type CTAProps = {
  title?: string;
  subtitle?: string;
};

/** Full-width enquiry call-to-action band used across pages. */
export default function CTA({
  title = "Need an industrial product? Tell us and talk to a real person.",
  subtitle = "Send your requirement and someone from MH Traders will get back to you with availability and a quote.",
}: CTAProps) {
  return (
    <section className="section border-t border-line bg-ink text-canvas">
      <div className="container-site grid gap-8 lg:grid-cols-[1.2fr_auto] lg:items-center">
        <div>
          <Image
            src="/images/logo/mh-traders-emblem.png"
            alt=""
            aria-hidden="true"
            width={207}
            height={201}
            className="mb-5 h-12 w-auto brightness-0 invert opacity-80"
          />
          <h2 className="font-serif text-2xl leading-snug tracking-tight sm:text-3xl">
            {title}
          </h2>
          {subtitle && <p className="mt-3 text-base text-canvas/80">{subtitle}</p>}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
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
    </section>
  );
}