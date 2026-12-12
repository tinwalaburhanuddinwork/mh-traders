import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { absoluteUrl } from "@/lib/business";

export const metadata: Metadata = {
  title: "Page Not Found | MH Traders",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/"),
    title: "Page Not Found | MH Traders",
  },
  twitter: { title: "Page Not Found | MH Traders" },
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-site max-w-2xl text-center">
        <Image
          src="/images/logo/mh-traders-emblem.png"
          alt=""
          aria-hidden="true"
          width={207}
          height={201}
          className="mx-auto mb-6 h-16 w-auto"
        />
        <span className="eyebrow">404</span>
        <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
          Page not found
        </h1>
        <p className="lead mt-5">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Back to Homepage
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}