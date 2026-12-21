import Link from "next/link";

/**
 * Consent + legal notice shown above the submit button on every lead form.
 * Required by the site protocol (form consent) and Illinois RPC (no
 * attorney–client relationship from a web inquiry).
 */
export default function FormConsent({ id }: { id: string }) {
  return (
    <p id={id} className="text-xs leading-relaxed text-charcoal-500">
      By submitting, you agree that Chicagoland Real Estate Law Offices may contact you by phone,
      text, or email about your request. Please don&apos;t include
      confidential details. Submitting this form does not create an
      attorney&ndash;client relationship. See our{" "}
      <Link href="/privacy" className="underline hover:text-gold-700">
        Privacy Policy
      </Link>{" "}
      and{" "}
      <Link href="/disclaimer" className="underline hover:text-gold-700">
        Legal Disclaimer
      </Link>
      .
    </p>
  );
}
