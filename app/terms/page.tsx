import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { FIRM } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: `Terms that govern use of the ${FIRM.name} website.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" path="/terms">
      <p>
        These Terms of Use govern your use of this website, operated by{" "}
        {FIRM.legalName}. By using the site you agree to these terms. If you
        don&apos;t agree, please don&apos;t use the site.
      </p>

      <h2>No legal advice; no attorney&ndash;client relationship</h2>
      <p>
        Everything on this site, including articles and FAQs, is general
        information about Illinois real estate law. It is not legal advice
        for your situation and may not reflect the most recent changes in the
        law. Using this site, submitting a form, calling, texting, or emailing
        us does not create an attorney&ndash;client relationship. That
        relationship begins only when we agree in writing to represent you.
        See our <Link href="/disclaimer">Legal Disclaimer</Link>.
      </p>

      <h2>Free case review</h2>
      <p>
        A free case review is an initial conversation to understand your
        matter and whether we can help. Fees for any representation are
        agreed in writing before work begins.
      </p>

      <h2>Accuracy</h2>
      <p>
        We try to keep the site accurate and current, but we make no
        guarantee that the content is complete, accurate, or up to date.
        Laws, procedures, and local practices change.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The text, design, and logo on this site belong to {FIRM.legalName} or
        are used with permission. Photographs are used under license (for
        example, from Pexels) and remain the property of their owners. You
        may share links to our pages, but please don&apos;t copy or
        republish the content without permission.
      </p>

      <h2>Third-party links</h2>
      <p>
        The site links to other websites (such as social media and Google
        Maps). We don&apos;t control those sites and aren&apos;t responsible
        for their content or privacy practices.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Please don&apos;t use the site for anything unlawful, submit false
        information, try to disrupt the site, or send spam through our forms.
      </p>

      <h2>Disclaimer of warranties and limitation of liability</h2>
      <p>
        The site is provided &ldquo;as is&rdquo; without warranties of any
        kind. To the fullest extent permitted by law, {FIRM.legalName} is not
        liable for any damages arising from your use of, or inability to use,
        the site or from relying on its content.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Illinois. Any
        dispute about the site will be handled in the state or federal courts
        located in Cook County, Illinois.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. The effective date at
        the top of the page shows when they last changed.
      </p>

      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a> or
        call <a href={`tel:${FIRM.phoneRaw}`}>{FIRM.phone}</a>.
      </p>
    </LegalPage>
  );
}
