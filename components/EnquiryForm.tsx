"use client";

import { useState } from "react";
import {
  whatsappHref,
  mailtoHref,
  defaultEnquiryMessage,
  hasWhatsApp,
  hasEmail,
  business,
} from "@/lib/business";
import { WhatsAppIcon, MailIcon } from "./icons";

/**
 * Lightweight enquiry form. Phase 1 has no backend, so the form composes a
 * message and hands it off to WhatsApp or email — it never leaves the
 * browser. Swap this for a server route / third-party endpoint later.
 *
 * Send buttons only appear once the relevant channel is verified in
 * lib/business.ts (so placeholder numbers/addresses are never used).
 */
export default function EnquiryForm() {
  const [name, setName] = useState("");
  const [requirement, setRequirement] = useState("");

  const enquiry = [
    name.trim() ? `Name: ${name.trim()}` : "",
    requirement.trim() ? `Requirement: ${requirement.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  const message = enquiry
    ? `Hello,\n\n${enquiry}`
    : defaultEnquiryMessage();

  return (
    <form
      className="card space-y-5 p-7 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        if (hasWhatsApp) {
          const href = whatsappHref(message);
          if (href) window.open(href, "_blank", "noopener,noreferrer");
        }
      }}
    >
      <div>
        <h2 className="font-serif text-2xl tracking-tight text-ink">
          Send your requirement
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Fill this in and send it to us via WhatsApp or email. A person will
          get back to you with availability and a quote.
        </p>
      </div>

      <div>
        <label htmlFor="enquiry-name" className="field-label">
          Your name
        </label>
        <input
          id="enquiry-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="field-input"
          placeholder="Your name"
          autoComplete="name"
        />
      </div>

      <div>
        <label htmlFor="enquiry-requirement" className="field-label">
          Your requirement
        </label>
        <textarea
          id="enquiry-requirement"
          value={requirement}
          onChange={(event) => setRequirement(event.target.value)}
          className="field-input min-h-[8rem] resize-y"
          placeholder="Describe the product you need — e.g. a ball bearing size, a conveyor belt, a component…"
        />
      </div>

      {hasWhatsApp || hasEmail ? (
        <div className="flex flex-col gap-3 sm:flex-row">
          {hasWhatsApp && (
            <button type="submit" className="btn btn-primary flex-1">
              <WhatsAppIcon size={18} />
              Send via WhatsApp
            </button>
          )}
          {hasEmail && (
            <a
              href={mailtoHref("Enquiry — " + business.name, message) as string}
              className="btn btn-secondary flex-1"
            >
              <MailIcon size={18} />
              Send via Email
            </a>
          )}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-brand-300 bg-brand-50 p-4 text-sm text-ink-soft">
          Contact details are being confirmed. Once available, you will be able
          to send this directly via WhatsApp or email from here.
        </div>
      )}
      <p className="text-xs text-ink-faint">
        Opening WhatsApp or your email app keeps your details private — we do
        not store personal information on this site.
      </p>
    </form>
  );
}