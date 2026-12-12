import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/business";

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center">
      <Image
        src="/images/logo/mh-traders-logo.png"
        alt={`${business.name} — ${business.tagline}`}
        width={1024}
        height={1024}
        priority
        className={compact ? "h-10 w-auto" : "h-12 w-auto md:h-14"}
      />
    </span>
  );
}

export function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${business.name} — home`}
      className="inline-flex items-center"
    >
      <Wordmark />
    </Link>
  );
}