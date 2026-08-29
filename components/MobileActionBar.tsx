"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneIcon, WhatsAppIcon, ArrowRightIcon } from "./icons";
import {
  business,
  phoneHref,
  whatsappHref,
  defaultEnquiryMessage,
  hasPhone,
} from "@/lib/business";

/**
 * Persistent bottom action bar for mobile users — the primary conversion
 * (phone / WhatsApp / enquiry). Hidden while the mobile menu is open to
 * avoid overlap (menu renders above it and includes its own CTAs).
 */
export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur lg:hidden">
      <div className="container-site grid grid-cols-3 gap-2 py-3">
        {hasPhone && (
          <a href={phoneHref()} className="btn btn-secondary btn-sm">
            <PhoneIcon size={16} />
            Call
          </a>
        )}
        {business.contact.whatsapp.verified && (
          <a
            href={whatsappHref(defaultEnquiryMessage()) as string}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <WhatsAppIcon size={16} />
            WhatsApp
          </a>
        )}
        <Link href="/contact" className="btn btn-primary btn-sm">
          Enquire
          <ArrowRightIcon size={14} />
        </Link>
      </div>
    </div>
  );
}