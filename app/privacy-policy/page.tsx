import { buildMetadata, getPageSeo } from "@/lib/seo";

const seo = getPageSeo("/privacy-policy");

export const metadata = buildMetadata(seo);

const sections = [
  { id: "who-this-applies-to", title: "1. Who this policy applies to" },
  { id: "information-we-collect", title: "2. Information we collect" },
  { id: "how-we-use-information", title: "3. How we use information" },
  { id: "legal-bases", title: "4. Legal bases for processing" },
  { id: "how-we-share-information", title: "5. How we share information" },
  { id: "international-transfers", title: "6. International transfers" },
  { id: "retention", title: "7. How long we keep information" },
  { id: "security", title: "8. Security" },
  { id: "childrens-privacy", title: "9. Children’s privacy" },
  { id: "your-rights", title: "10. Your rights and choices" },
  { id: "data-deletion", title: "11. How to request deletion of your data" },
  { id: "cookies", title: "12. Cookies and website data" },
  { id: "changes", title: "13. Changes to this policy" },
  { id: "contact", title: "14. Contact us" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-site py-16 md:py-20">
          <span className="eyebrow">Legal</span>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-5 text-sm text-ink-soft">
            Effective date: [EFFECTIVE_DATE]
            <br />
            Last updated: [LAST_UPDATED_DATE]
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-16">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="Privacy policy sections" className="card p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
                On this page
              </h2>
              <ol className="mt-4 space-y-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-sm text-ink-soft transition-colors hover:text-ink"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="space-y-10 leading-relaxed text-ink-soft">
            <p>
              [OPERATOR_LEGAL_NAME] (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;)
              operates [PUBLIC_DOMAIN] and the school WhatsApp assistant (the
              &ldquo;Service&rdquo;). This Privacy Policy explains what personal
              information we collect, why we collect it, how we use and share it,
              how long we keep it, and how you can request deletion.
            </p>

            <section id="who-this-applies-to" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                1. Who this policy applies to
              </h2>
              <p className="mt-4">This policy applies to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Schools and school staff who use the Service.</li>
                <li>Parents and guardians who communicate with a school through WhatsApp.</li>
                <li>Students whose information is provided by a school or parent/guardian.</li>
                <li>Visitors to our public website.</li>
              </ul>
              <p className="mt-4">
                The Service is intended for parents, guardians, and school staff.
                It is not intended for direct use by children.
              </p>
            </section>

            <section id="information-we-collect" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                2. Information we collect
              </h2>

              <h3 className="mt-5 text-base font-semibold text-ink">
                A. Information provided by schools
              </h3>
              <p className="mt-2">Schools may provide records such as:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Parent/guardian name, phone number, role, and linked student.</li>
                <li>Student name and class.</li>
                <li>Teacher names, roles, subjects, classes, and contact information.</li>
                <li>Homework, timetable, notices, and other school content.</li>
                <li>Leave application records, including dates, reason, and status.</li>
                <li>Parent concern records, including a summary and optional student link.</li>
                <li>Callback requests, including summary, preferred time, and status.</li>
              </ul>

              <h3 className="mt-5 text-base font-semibold text-ink">
                B. Information you provide through WhatsApp
              </h3>
              <p className="mt-2">When you message a school’s WhatsApp assistant, we may collect:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Your WhatsApp phone number and WhatsApp identifiers.</li>
                <li>Message content, including text and button selections.</li>
                <li>
                  Information you choose to share, such as leave dates, reasons,
                  concerns, callback preferences, or questions about your child.
                </li>
                <li>WhatsApp message IDs and timestamps used to process and de-duplicate messages.</li>
              </ul>
              <p className="mt-4">
                We currently process text messages and interactive button replies.
                Other message types may be received by Meta but are not stored by
                our application.
              </p>

              <h3 className="mt-5 text-base font-semibold text-ink">
                C. Information collected automatically
              </h3>
              <p className="mt-2">
                Our hosting, database, security, and logging providers may collect
                technical information such as:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>IP address, device and browser type, and request metadata.</li>
                <li>Pages visited, timestamps, and error or diagnostic logs.</li>
                <li>WhatsApp delivery and message identifiers.</li>
              </ul>

              <h3 className="mt-5 text-base font-semibold text-ink">
                D. Information from service providers
              </h3>
              <p className="mt-2">
                We receive information from Meta/WhatsApp to deliver and receive
                WhatsApp messages, and from Google services when a school uses
                Google Sheets for school-data import or export.
              </p>
              <p className="mt-4">
                We do not currently process payment card data through the Service.
              </p>
            </section>

            <section id="how-we-use-information" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                3. How we use information
              </h2>
              <p className="mt-4">We use personal information to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Provide, operate, and maintain the Service.</li>
                <li>Reply to admissions, parent, and general school inquiries.</li>
                <li>
                  Send school-authorized information such as notices, homework,
                  timetables, teacher information, and documents.
                </li>
                <li>Process leave applications, callback requests, and parent concerns.</li>
                <li>Maintain conversation history and service continuity.</li>
                <li>Authenticate school access and prevent misuse, fraud, and security incidents.</li>
                <li>Debug errors, monitor reliability, and improve the Service.</li>
                <li>Comply with legal obligations and enforce our agreements.</li>
              </ul>
              <p className="mt-4">
                We use automated systems, including AI/LLM providers, to understand
                messages and generate responses. AI-generated replies may be sent
                automatically, and school staff may review or follow up. We do not
                make solely automated decisions that produce legal or similarly
                significant effects, such as automatically approving leave or
                admissions.
              </p>
              <p className="mt-4">
                We do not sell personal information or use it for third-party
                advertising.
              </p>
            </section>

            <section id="legal-bases" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                4. Legal bases for processing
              </h2>
              <p className="mt-4">
                Where required by applicable law, we rely on one or more of these
                legal bases:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Contract: to provide the Service to a school or user.</li>
                <li>Consent: where you or your school have given valid consent.</li>
                <li>Legitimate interests: to operate, secure, and improve the Service.</li>
                <li>Legal obligation: to comply with applicable law.</li>
                <li>Vital interests: to protect someone’s safety where necessary.</li>
              </ul>
              <p className="mt-4">
                Where Indian data protection law applies, we process personal data
                on the basis of consent or applicable legitimate uses. Schools are
                responsible for obtaining any notices, permissions, or verifiable
                parental consents required for student data they provide.
              </p>
            </section>

            <section id="how-we-share-information" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                5. How we share information
              </h2>
              <p className="mt-4">We may share personal information with:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Meta/WhatsApp, to send and receive WhatsApp messages and operate
                  the WhatsApp Business Service.
                </li>
                <li>Our hosting and database providers, to store and run the Service.</li>
                <li>
                  Google Cloud/Google Sheets, when a school uses Google Sheets for
                  data import or export.
                </li>
                <li>Our configured AI/LLM provider, to process message content and generate responses.</li>
                <li>
                  The relevant school, where the school needs the information to
                  respond to a parent, process a request, or manage its records.
                </li>
                <li>
                  Service providers who help with security, logging, support, or
                  infrastructure under contractual obligations.
                </li>
                <li>
                  Legal and safety recipients, where required by law or necessary
                  to protect rights, safety, or security.
                </li>
                <li>
                  A successor entity, in connection with a merger, acquisition, or
                  transfer of the Service.
                </li>
              </ul>
              <p className="mt-4">
                We require service providers to protect personal information and
                use it only for the services they provide to us.
              </p>
            </section>

            <section id="international-transfers" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                6. International transfers
              </h2>
              <p className="mt-4">
                Our service providers may process information in countries other
                than your own. Where required, we use contractual or other
                safeguards for international transfers.
              </p>
            </section>

            <section id="retention" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                7. How long we keep information
              </h2>
              <p className="mt-4">
                We retain personal information for as long as needed to provide the
                Service and for the purposes described in this policy.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  School, parent, student, teacher, and conversation records are
                  generally retained while the school account is active.
                </li>
                <li>
                  Messages, leave applications, concerns, and callback requests are
                  retained for [RETENTION_PERIOD].
                </li>
                <li>Technical and security logs are retained for [LOG_RETENTION_PERIOD].</li>
                <li>
                  After a verified deletion request, we aim to delete or anonymize
                  applicable records within [DELETION_RESPONSE_DAYS] days, except
                  where we must retain limited information for legal, security,
                  dispute-resolution, or backup purposes.
                </li>
                <li>
                  Backups may retain deleted information for up to [BACKUP_RETENTION_PERIOD].
                </li>
              </ul>
            </section>

            <section id="security" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                8. Security
              </h2>
              <p className="mt-4">
                We use reasonable technical and organizational safeguards,
                including access controls, encryption in transit where supported,
                secret management, monitoring, and restricted access to personal
                information. No method of transmission or storage is completely
                secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section id="childrens-privacy" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                9. Children’s privacy
              </h2>
              <p className="mt-4">
                The Service is intended for parents, guardians, and school staff,
                not for direct use by children. Student information is provided by
                a school or parent/guardian. We do not knowingly collect personal
                information directly from children.
              </p>
              <p className="mt-4">
                Schools are responsible for providing any required notices and
                obtaining any required parental consents for student information.
                Parents/guardians may contact us or the school to exercise rights
                relating to a student’s information.
              </p>
            </section>

            <section id="your-rights" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                10. Your rights and choices
              </h2>
              <p className="mt-4">Where applicable, you may have the right to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Access the personal information we hold about you.</li>
                <li>Request correction of inaccurate information.</li>
                <li>Request deletion of your information.</li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>Object to or restrict certain processing.</li>
                <li>Request portability of certain information.</li>
                <li>Complain to a data protection authority.</li>
                <li>Nominate another person to exercise your rights where applicable.</li>
              </ul>
              <p className="mt-4">
                To exercise these rights, contact us at inquiry@mhtraders.in. We may
                need to verify your identity or authority. If your request concerns
                school records, we may direct you to the school or coordinate with
                the school.
              </p>
              <p className="mt-4">
                You may also contact your school to correct or update parent,
                student, or teacher records.
              </p>
            </section>

            <section id="data-deletion" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                11. How to request deletion of your data
              </h2>
              <p className="mt-4">
                You can request deletion by emailing inquiry@mhtraders.in with the
                subject &ldquo;Data Deletion Request&rdquo;.
              </p>
              <p className="mt-4">Please include:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Your full name.</li>
                <li>Your WhatsApp phone number with country code.</li>
                <li>The school name.</li>
                <li>The student’s name and class, if you are a parent/guardian.</li>
                <li>Whether you are the parent/guardian, student, or authorized representative.</li>
              </ul>
              <p className="mt-4">
                We may verify your request with the school or through your WhatsApp
                number before deleting information. We will delete or anonymize
                applicable records, including profile, conversation, message
                content, leave, concern, and callback records, unless we must
                retain limited information for legal, security, dispute-resolution,
                or backup purposes.
              </p>
              <p className="mt-4">
                We aim to respond within [DELETION_RESPONSE_DAYS] days. Backups may
                take up to [BACKUP_RETENTION_PERIOD] to expire.
              </p>
              <p className="mt-4">
                We cannot delete information held independently by Meta/WhatsApp.
                To manage or delete WhatsApp account data, use Meta’s controls or
                contact Meta. Information held solely by your school may need to be
                deleted by the school.
              </p>
            </section>

            <section id="cookies" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                12. Cookies and website data
              </h2>
              <p className="mt-4">
                Our public website may use essential cookies or local storage
                required for security and basic functionality. We do not use
                advertising cookies. If we introduce analytics or non-essential
                cookies, we will update this policy and, where required, request
                consent.
              </p>
            </section>

            <section id="changes" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                13. Changes to this policy
              </h2>
              <p className="mt-4">
                We may update this Privacy Policy from time to time. The updated
                version will be posted on this page with a new &ldquo;Last
                updated&rdquo; date. If changes are material, we may provide
                additional notice through the Service or the school.
              </p>
            </section>

            <section id="contact" className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                14. Contact us
              </h2>
              <p className="mt-4">
                For privacy questions, data requests, or complaints, contact:
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <span className="font-medium text-ink">Operator:</span>{" "}
                  [OPERATOR_LEGAL_NAME]
                </li>
                <li>
                  <span className="font-medium text-ink">Address:</span>{" "}
                  [REGISTERED_ADDRESS]
                </li>
                <li>
                  <span className="font-medium text-ink">Privacy email:</span>{" "}
                  inquiry@mhtraders.in
                </li>
                <li>
                  <span className="font-medium text-ink">Grievance/Privacy Officer:</span>{" "}
                  [GRIEVANCE_OFFICER_NAME]
                </li>
                <li>
                  <span className="font-medium text-ink">Grievance email:</span>{" "}
                  inquiry@mhtraders.in
                </li>
              </ul>
              <p className="mt-4">
                If your concern relates to school records, please contact the
                relevant school first. You may also have the right to complain to
                your local data protection authority.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
