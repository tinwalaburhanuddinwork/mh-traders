"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { MenuIcon, CloseIcon, PhoneIcon } from "./icons";
import { siteNavigation, isActivePath } from "@/lib/site";
import { business, phoneHref, hasPhone } from "@/lib/business";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  // Close the menu if the route changes (e.g. browser back / direct nav).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur transition-shadow ${
          scrolled ? "shadow-soft" : ""
        }`}
      >
      <div className="flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <div className="container-site flex items-center justify-between gap-4">
          <Logo />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex"
          >
            {siteNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  isActivePath(pathname, item.href) ? "page" : undefined
                }
                className={`text-sm font-medium transition-colors ${
                  isActivePath(pathname, item.href)
                    ? "text-ink"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {hasPhone && (
              <a
                href={phoneHref()}
                className="hidden items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink xl:flex"
              >
                <PhoneIcon size={16} />
                {business.contact.phone.display}
              </a>
            )}
            <Link href="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Get in Touch
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink lg:hidden"
            >
              {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </div>
      </header>

      {/* Mobile menu — rendered as a sibling of <header>, not inside it, so
          fixed positioning is always viewport-relative (the header's
          backdrop-blur can become a containing block for fixed descendants
          in some engines, which collapses the panel). */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto border-t border-line bg-canvas lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="container-site flex flex-col gap-1 py-6 pb-28"
          >
            {siteNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={
                  isActivePath(pathname, item.href) ? "page" : undefined
                }
                className={`rounded-md px-3 py-3 text-base font-medium transition-colors ${
                  isActivePath(pathname, item.href)
                    ? "bg-brand-50 text-ink"
                    : "text-ink-soft hover:bg-brand-50 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-6 border-t border-line pt-6">
              <Link href="/contact" onClick={closeMenu} className="btn btn-primary w-full">
                Get in Touch
              </Link>
              {hasPhone && (
                <a
                  href={phoneHref()}
                  className="btn btn-secondary mt-3 w-full"
                >
                  <PhoneIcon size={18} />
                  Call {business.contact.phone.display}
                </a>
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}