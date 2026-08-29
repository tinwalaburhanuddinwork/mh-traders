import Link from "next/link";
import { business, addressLines } from "@/lib/business";
import { MapPinIcon, ExternalIcon } from "./icons";

/**
 * Google Maps embed. When `business.map.embedUrl` is empty (no verified
 * location yet) we render a clearly-marked placeholder instead of guessing
 * an arbitrary map location.
 */
export default function GoogleMap() {
  const { embedUrl, directionsUrl } = business.map;
  const address = addressLines();

  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-surface shadow-line">
      <div className="h-[300px] w-full bg-brand-50 md:h-[420px]">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={`Map showing the location of ${business.name} in ${business.address.city}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="text-brand-700">
              <MapPinIcon size={40} />
            </span>
            <p className="max-w-xs text-sm text-ink-soft">
              The map is currently being set up for {business.name},{" "}
              {business.address.city}.
            </p>
            <p className="max-w-xs text-xs text-ink-faint">
              (Add a verified Google Maps embed URL in{" "}
              <code className="rounded bg-surface px-1 py-0.5 text-[0.7rem]">lib/business.ts</code>)
            </p>
          </div>
        )}
      </div>
      <figcaption className="flex flex-col gap-3 border-t border-line p-5 sm:flex-row sm:items-center sm:justify-between">
        <address className="not-italic text-sm leading-relaxed text-ink-soft">
          {address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
        {directionsUrl ? (
          <Link
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex shrink-0 items-center gap-1.5 text-sm"
          >
            Get directions
            <ExternalIcon size={15} />
          </Link>
        ) : (
          <span className="shrink-0 text-xs text-ink-faint">
            Directions link pending
          </span>
        )}
      </figcaption>
    </figure>
  );
}