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

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="container-site py-16 md:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="max-w-3xl">
            <Image
              src="/images/logo/mh-traders-emblem.png"
              alt=""
              aria-hidden="true"
              width={207}
              height={201}
              className="mb-5 h-14 w-auto lg:hidden"
            />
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

          <div className="relative hidden lg:block">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-surface">
              <Image
                src="/images/products/rubber-conveyor-belt-roll.jpg"
                alt="Roll of rubber conveyor belting supplied by MH Traders, Kolkata"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-ink/5" />
            </div>
            <span className="mt-3 block text-right text-[0.7rem] text-ink-faint">
              Genuine product in stock — MH Traders, Kolkata
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}