import {
  business,
  hasPhone,
  hasEmail,
  hasWhatsApp,
  hasVerifiedContact,
  phoneHref,
  mailtoHref,
  whatsappHref,
  defaultEnquiryMessage,
} from "@/lib/business";
import { PhoneIcon, WhatsAppIcon, MailIcon } from "./icons";

/**
 * Renders verified contact details (phone / WhatsApp / email).
 * Until real business information is added and verified in lib/business.ts,
 * it shows a clearly-marked placeholder instead of inventing details.
 */
export default function ContactInfo() {
  if (!hasVerifiedContact) {
    return (
      <div className="rounded-lg border border-dashed border-brand-300 bg-brand-50 p-5">
        <p className="text-sm font-medium text-ink">
          Contact details are being confirmed.
        </p>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
          Please check back shortly. In the meantime you can still send your
          requirement through the enquiry form.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {hasPhone && (
        <li>
          <a
            href={phoneHref()}
            className="flex items-start gap-3 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            <PhoneIcon size={18} className="mt-0.5 shrink-0 text-brand-700" />
            <span>{business.contact.phone.display}</span>
          </a>
        </li>
      )}
      {hasEmail && (
        <li>
          <a
            href={mailtoHref() as string}
            className="flex items-start gap-3 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            <MailIcon size={18} className="mt-0.5 shrink-0 text-brand-700" />
            <span>{business.contact.email.value}</span>
          </a>
        </li>
      )}
      {hasWhatsApp && (
        <li>
          <a
            href={whatsappHref(defaultEnquiryMessage()) as string}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            <WhatsAppIcon size={18} className="mt-0.5 shrink-0 text-brand-700" />
            <span>{business.contact.whatsapp.display}</span>
          </a>
        </li>
      )}
    </ul>
  );
}