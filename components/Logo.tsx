import Link from "next/link";
import { business } from "@/lib/business";

/** Simple wordmark monogram used until a real MH Traders logo is provided. */
export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-surface font-serif text-lg font-semibold tracking-tight text-ink shadow-line">
        MH
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="font-serif text-lg font-semibold tracking-tight text-ink">
            {business.name}
          </span>
          <span className="text-[0.66rem] font-medium uppercase tracking-[0.14em] text-ink-faint">
            {business.tagline}
          </span>
        </span>
      )}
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