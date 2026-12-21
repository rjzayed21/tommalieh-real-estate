"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { CASE_TYPES, FIRM } from "@/lib/constants";
import { submitLead } from "@/lib/submitLead";
import FormConsent from "@/components/FormConsent";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    setSending(true);
    setError("");
    try {
      await submitLead({
        firstName: get("firstName"),
        lastName: get("lastName"),
        phone: get("phone"),
        email: get("email"),
        caseType: get("caseType"),
        message: get("message"),
        source: "Contact page",
      });
      setSubmitted(true);
    } catch {
      setError(
        `Sorry, your message didn't go through. Please call us at ${FIRM.phone} or email ${FIRM.email}.`
      );
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div role="status" className="flex flex-col items-center py-8 text-center">
        <CheckCircle2 aria-hidden="true" className="mb-4 h-12 w-12 text-gold-500" />
        <h3 className="mb-2 text-xl font-bold text-charcoal-800">
          Message Received
        </h3>
        <p className="text-charcoal-500">
          Thank you for reaching out. A member of our team will contact you
          shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-label="Contact Chicagoland Real Estate Law Offices">
      <p className="text-xs text-charcoal-500">All fields are required.</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-firstName" className="mb-1 block text-sm font-medium text-charcoal-700">
            First Name
          </label>
          <input
            id="contact-firstName"
          name="firstName"
          autoComplete="given-name"
            type="text"
            required
            className="w-full rounded-md border border-charcoal-300 px-3 py-2 focus:border-gold-700 focus:outline-none focus:ring-2 focus:ring-gold-700"
          />
        </div>
        <div>
          <label htmlFor="contact-lastName" className="mb-1 block text-sm font-medium text-charcoal-700">
            Last Name
          </label>
          <input
            id="contact-lastName"
          name="lastName"
          autoComplete="family-name"
            type="text"
            required
            className="w-full rounded-md border border-charcoal-300 px-3 py-2 focus:border-gold-700 focus:outline-none focus:ring-2 focus:ring-gold-700"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-phone" className="mb-1 block text-sm font-medium text-charcoal-700">
          Phone
        </label>
        <input
          id="contact-phone"
          name="phone"
          autoComplete="tel"
          type="tel"
          required
          className="w-full rounded-md border border-charcoal-300 px-3 py-2 focus:border-gold-700 focus:outline-none focus:ring-2 focus:ring-gold-700"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="mb-1 block text-sm font-medium text-charcoal-700">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          autoComplete="email"
          type="email"
          required
          className="w-full rounded-md border border-charcoal-300 px-3 py-2 focus:border-gold-700 focus:outline-none focus:ring-2 focus:ring-gold-700"
        />
      </div>

      <div>
        <label htmlFor="contact-caseType" className="mb-1 block text-sm font-medium text-charcoal-700">
          Case Type
        </label>
        <select
          id="contact-caseType"
          name="caseType"
          required
          defaultValue=""
          className="w-full rounded-md border border-charcoal-300 px-3 py-2 focus:border-gold-700 focus:outline-none focus:ring-2 focus:ring-gold-700"
        >
          <option value="" disabled>
            Select a case type
          </option>
          {CASE_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1 block text-sm font-medium text-charcoal-700">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="w-full rounded-md border border-charcoal-300 px-3 py-2 focus:border-gold-700 focus:outline-none focus:ring-2 focus:ring-gold-700"
        />
      </div>

      <FormConsent id="contact-consent" />

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        aria-describedby="contact-consent"
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? "Sending…" : "Submit Request"}
      </button>
    </form>
  );
}
