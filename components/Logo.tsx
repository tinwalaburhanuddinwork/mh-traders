import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/business";

export function Wordmark({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className="inline-flex items-center">
      <Image
        src="/images/logo/mh-traders-logo.png"
        alt={`${business.name} — ${business.tagline}`}
        width={820}
        height={383}
        priority
        className={
          className ?? (compact ? "h-10 w-auto" : "h-14 w-auto md:h-16")
        }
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