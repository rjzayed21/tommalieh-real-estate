"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { CASE_TYPES, FIRM } from "@/lib/constants";
import { submitLead } from "@/lib/submitLead";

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
      <div className="flex flex-col items-center py-8 text-center">
        <CheckCircle2 className="mb-4 h-12 w-12 text-gold-500" />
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
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-charcoal-700">
            First Name
          </label>
          <input
            name="firstName"
            type="text"
            required
            className="w-full rounded-md border border-charcoal-200 px-3 py-2 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-charcoal-700">
            Last Name
          </label>
          <input
            name="lastName"
            type="text"
            required
            className="w-full rounded-md border border-charcoal-200 px-3 py-2 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-charcoal-700">
          Phone
        </label>
        <input
          name="phone"
          type="tel"
          required
          className="w-full rounded-md border border-charcoal-200 px-3 py-2 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-charcoal-700">
          Email
        </label>
        <input
          name="email"
          type="email"
          required
          className="w-full rounded-md border border-charcoal-200 px-3 py-2 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-charcoal-700">
          Case Type
        </label>
        <select
          name="caseType"
          required
          defaultValue=""
          className="w-full rounded-md border border-charcoal-200 px-3 py-2 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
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
        <label className="mb-1 block text-sm font-medium text-charcoal-700">
          Message
        </label>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full rounded-md border border-charcoal-200 px-3 py-2 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? "Sending…" : "Submit Request"}
      </button>
    </form>
  );
}
