import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { FIRM } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Accessibility Statement",
  description: `${FIRM.name}'s commitment to an accessible website, and how to report a barrier.`,
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility Statement" path="/accessibility">
      <p>
        {FIRM.legalName} wants everyone, including people with disabilities,
        to be able to use this website and reach us easily.
      </p>

      <h2>Our standard</h2>
      <p>
        We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2,
        Level AA. The site is built to work with a keyboard alone and with
        screen readers. It uses text alternatives for meaningful images,
        sufficient color contrast, labeled form fields, visible focus
        indicators, and respects your device&apos;s reduced-motion setting.
      </p>

      <h2>How we test</h2>
      <p>
        We check the site with automated accessibility tools and manual
        keyboard and screen reader testing, and we review it when we make
        significant changes. This statement was last reviewed on December
        14, 2026.
      </p>

      <h2>Known limitations</h2>
      <ul>
        <li>
          The embedded Google Map is provided by Google and may not be fully
          accessible. Our address is always listed in plain text, and you can
          call us for directions.
        </li>
        <li>
          Some linked third-party sites (such as social media) are outside
          our control.
        </li>
      </ul>

      <h2>Report a problem or ask for help</h2>
      <p>
        If anything on this site is hard to use, or you need information in
        another format, please tell us. We&apos;ll respond within two
        business days and help you get what you need, including by phone.
      </p>
      <ul>
        <li>
          Phone: <a href={`tel:${FIRM.phoneRaw}`}>{FIRM.phone}</a>
        </li>
        <li>
          Email: <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>
        </li>
        <li>Mail: {FIRM.address.full}</li>
      </ul>
    </LegalPage>
  );
}
