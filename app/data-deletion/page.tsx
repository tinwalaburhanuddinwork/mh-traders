import Link from "next/link";
import { buildMetadata, getPageSeo } from "@/lib/seo";

const seo = getPageSeo("/data-deletion");

export const metadata = buildMetadata(seo);

export default function DataDeletionPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-site py-16 md:py-20">
          <span className="eyebrow">Legal</span>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Data Deletion Instructions
          </h1>
          <p className="mt-5 max-w-2xl text-sm text-ink-soft">
            How to request deletion of personal information associated with the
            Service.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <div className="max-w-3xl space-y-8 leading-relaxed text-ink-soft">
            <p>To request deletion of your data:</p>
            <ol className="list-decimal space-y-3 pl-5">
              <li>
                Email inquiry@mhtraders.in with the subject &ldquo;Data Deletion
                Request&rdquo;.
              </li>
              <li>
                Include your full name, WhatsApp phone number with country code,
                school name, and student name/class if you are a parent/guardian.
              </li>
              <li>We may verify your identity or authority with the school.</li>
              <li>We will delete or anonymize applicable records and confirm the outcome.</li>
            </ol>

            <p>
              We aim to respond within [DELETION_RESPONSE_DAYS] days. Limited
              information may be retained for legal, security, dispute-resolution,
              or backup purposes for up to [BACKUP_RETENTION_PERIOD].
            </p>

            <p>
              We cannot delete data that Meta/WhatsApp holds independently, or data
              that is held solely by your school. Please use Meta’s controls or
              contact the school for those records.
            </p>

            <p className="pt-2 text-sm">
              See also:{" "}
              <Link href="/privacy-policy" className="text-link">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
