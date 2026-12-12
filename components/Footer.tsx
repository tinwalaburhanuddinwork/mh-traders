import Link from "next/link";
import { Wordmark } from "./Logo";
import ContactInfo from "./ContactInfo";
import { MapPinIcon } from "./icons";
import {
  business,
  addressLines,
  businessLocationLine,
} from "@/lib/business";
import { siteNavigation, footerProductLinks } from "@/lib/site";

const year = new Date().getFullYear();

export default function Footer() {
  const address = addressLines();

  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-site py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Company */}
          <div>
            <Wordmark className="h-24 w-auto md:h-28" />
            <p className="lead mt-5 text-sm leading-relaxed">
              {business.description}
            </p>
            <p className="mt-5 text-sm font-medium text-ink-soft">
              {businessLocationLine()}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer — quick links">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3">
              {siteNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Products */}
          <nav aria-label="Footer — products">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Products
            </h2>
            <ul className="mt-5 space-y-3">
              {footerProductLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/products"
              className="text-link mt-4 inline-block text-sm"
            >
              View all products →
            </Link>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Contact
            </h2>
            <div className="mt-5 space-y-4">
              <ContactInfo />
              <p className="flex items-start gap-3 text-sm text-ink-soft">
                <MapPinIcon size={18} className="mt-0.5 shrink-0 text-brand-700" />
                <span>
                  {address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-4 py-6 pb-24 text-[0.8125rem] text-ink-faint sm:flex-row sm:items-start sm:justify-between lg:pb-6">
          <div className="space-y-3">
            <p>
              © {year} {business.name}. All rights reserved.
            </p>
            <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
              <Link
                href="/privacy-policy"
                className="text-ink-soft transition-colors hover:text-ink"
              >
                Privacy Policy
              </Link>
              <Link
                href="/data-deletion"
                className="text-ink-soft transition-colors hover:text-ink"
              >
                Data Deletion
              </Link>
            </nav>
          </div>
          <div className="max-w-md leading-relaxed sm:text-right">
            <p>
              Product and premises photos: © {business.name}.
            </p>
            <p className="mt-1">
              Brand logos shown for identification; their trademarks belong to
              their respective owners.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}