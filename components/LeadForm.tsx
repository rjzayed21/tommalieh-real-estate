"use client";

import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, CheckCircle2 } from "lucide-react";
import { CASE_TYPES, FIRM, type CaseType } from "@/lib/constants";
import { submitLead } from "@/lib/submitLead";
import FormConsent from "./FormConsent";

type FormState = {
  firstName: string;
  lastName: string;
  caseType: CaseType | "";
  message: string;
  phone: string;
  email: string;
};

const INITIAL_STATE: FormState = {
  firstName: "",
  lastName: "",
  caseType: "",
  message: "",
  phone: "",
  email: "",
};

const INPUT_CLASS =
  "w-full rounded-md border border-charcoal-300 px-3 py-2 focus:border-gold-700 focus:outline-none focus:ring-2 focus:ring-gold-700";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function LeadForm({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // Lock page scroll and remember what had focus so we can return to it.
  useEffect(() => {
    if (isOpen) {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      returnFocusRef.current?.focus?.();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Move focus into the dialog on open and on every step change.
  useEffect(() => {
    if (!isOpen) return;
    const panel = panelRef.current;
    if (!panel) return;
    const target =
      panel.querySelector<HTMLElement>("[data-autofocus]") ??
      panel.querySelector<HTMLElement>(FOCUSABLE);
    target?.focus();
  }, [isOpen, step, submitted]);

  if (!isOpen) return null;

  const totalSteps = 4;

  function reset() {
    setStep(1);
    setForm(INITIAL_STATE);
    setSubmitted(false);
    setSending(false);
    setError("");
  }

  function handleClose() {
    onClose();
    setTimeout(reset, 300);
  }

  // Esc closes; Tab / Shift+Tab stay inside the dialog.
  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") {
      e.stopPropagation();
      handleClose();
      return;
    }
    if (e.key !== "Tab" || !panelRef.current) return;
    const items = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
    );
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step < totalSteps || sending) return;
    setSending(true);
    setError("");
    try {
      await submitLead({
        ...form,
        source: `Free Case Review pop-up (${window.location.pathname})`,
      });
      setSubmitted(true);
    } catch {
      setError(
        `Sorry, your request didn't go through. Please call us at ${FIRM.phone} or email ${FIRM.email}.`
      );
    } finally {
      setSending(false);
    }
  }

  const canAdvanceStep1 = form.firstName.trim() && form.lastName.trim();
  const canAdvanceStep2 = form.caseType !== "";
  const canAdvanceStep3 = form.message.trim().length > 0;
  const canSubmit = form.phone.trim() && form.email.trim();

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
      onClick={handleClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-form-title"
        onKeyDown={handleKeyDown}
        className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close form"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center text-charcoal-500 hover:text-charcoal-800"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div role="status" className="flex flex-col items-center py-8 text-center">
              <CheckCircle2 aria-hidden="true" className="mb-4 h-12 w-12 text-gold-500" />
              <h2 id="lead-form-title" className="mb-2 text-xl font-bold text-charcoal-800">
                Thank You, {form.firstName}
              </h2>
              <p className="mb-6 text-charcoal-600">
                We&apos;ve received your request for a free case review. Our
                team will contact you shortly, or call us now at{" "}
                <a
                  href={`tel:${FIRM.phoneRaw}`}
                  className="font-semibold text-gold-700"
                >
                  {FIRM.phone}
                </a>
                .
              </p>
              <button
                type="button"
                data-autofocus
                onClick={handleClose}
                className="btn-primary"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h2 id="lead-form-title" className="text-xl font-bold text-charcoal-800">
                  Free Case Review
                </h2>
                <p
                  className="mt-1 text-xs font-semibold uppercase tracking-wide text-gold-700"
                  aria-live="polite"
                >
                  Step {step} of {totalSteps}
                </p>
                <div
                  className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-charcoal-100"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-gold-500 transition-all duration-300 motion-reduce:transition-none"
                    style={{ width: `${(step / totalSteps) * 100}%` }}
                  />
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="lead-firstName" className="mb-1 block text-sm font-medium text-charcoal-700">
                        First Name
                      </label>
                      <input
                        id="lead-firstName"
                        type="text"
                        required
                        data-autofocus
                        autoComplete="given-name"
                        value={form.firstName}
                        onChange={(e) =>
                          setForm({ ...form, firstName: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="lead-lastName" className="mb-1 block text-sm font-medium text-charcoal-700">
                        Last Name
                      </label>
                      <input
                        id="lead-lastName"
                        type="text"
                        required
                        autoComplete="family-name"
                        value={form.lastName}
                        onChange={(e) =>
                          setForm({ ...form, lastName: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <fieldset>
                    <legend className="mb-2 block text-sm font-medium text-charcoal-700">
                      What type of case do you have?
                    </legend>
                    <div className="space-y-2">
                      {CASE_TYPES.map((type, i) => (
                        <button
                          type="button"
                          key={type}
                          aria-pressed={form.caseType === type}
                          data-autofocus={i === 0 ? true : undefined}
                          onClick={() => setForm({ ...form, caseType: type })}
                          className={`w-full rounded-md border px-3 py-2 text-left text-sm transition-colors ${
                            form.caseType === type
                              ? "border-gold-700 bg-gold-50 font-semibold text-charcoal-800"
                              : "border-charcoal-300 text-charcoal-700 hover:border-gold-500"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                )}

                {step === 3 && (
                  <div>
                    <label htmlFor="lead-message" className="mb-1 block text-sm font-medium text-charcoal-700">
                      Tell us briefly about your situation
                    </label>
                    <p id="lead-message-hint" className="mb-2 text-xs text-charcoal-500">
                      A few sentences is plenty. Please leave out confidential details.
                    </p>
                    <textarea
                      id="lead-message"
                      required
                      data-autofocus
                      aria-describedby="lead-message-hint"
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="lead-phone" className="mb-1 block text-sm font-medium text-charcoal-700">
                        Phone Number
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        data-autofocus
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="lead-email" className="mb-1 block text-sm font-medium text-charcoal-700">
                        Email Address
                      </label>
                      <input
                        id="lead-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <FormConsent id="lead-consent" />
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="flex min-h-[44px] items-center gap-1 text-sm font-medium text-charcoal-600 hover:text-charcoal-800"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < totalSteps ? (
                    <button
                      type="button"
                      disabled={
                        (step === 1 && !canAdvanceStep1) ||
                        (step === 2 && !canAdvanceStep2) ||
                        (step === 3 && !canAdvanceStep3)
                      }
                      onClick={() => setStep(step + 1)}
                      className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Continue
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!canSubmit || sending}
                      aria-describedby="lead-consent"
                      className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {sending ? "Sending…" : "Submit"}
                    </button>
                  )}
                </div>
              </form>

              {error && (
                <p role="alert" className="mt-4 text-center text-sm text-red-700">
                  {error}
                </p>
              )}

              <p className="mt-4 text-center text-xs text-charcoal-500">
                Or call us now at{" "}
                <a
                  href={`tel:${FIRM.phoneRaw}`}
                  className="font-semibold text-gold-700"
                >
                  {FIRM.phone}
                </a>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
