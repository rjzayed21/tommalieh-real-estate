import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { FIRM } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${FIRM.name} collects, uses, and protects information submitted through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy">
      <p>
        This Privacy Policy explains how {FIRM.legalName} (&ldquo;we,&rdquo;
        &ldquo;us&rdquo;) handles information collected through this website.
        By using the site, you agree to this policy.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Information you give us.</strong> When you fill out a
          contact or case review form, we collect your name, phone number,
          email address, the type of matter, and the message you write. If you
          call, text, or email us, we receive the information you choose to
          share.
        </li>
        <li>
          <strong>Technical information.</strong> Like most websites, our
          hosting provider automatically records basic technical data such as
          your IP address, browser type, the pages you visit, and the time of
          your visit. This is used to run and secure the site.
        </li>
      </ul>
      <p>
        We do not use advertising pixels, cross-site tracking cookies,
        session-recording tools, or third-party chat widgets.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your inquiry and evaluate whether we can help.</li>
        <li>To contact you by phone, text, or email about your request.</li>
        <li>To operate, maintain, and protect the website.</li>
        <li>To comply with legal and professional obligations.</li>
      </ul>
      <p>
        We do not send marketing texts, and we do not add you to a mailing
        list without your separate permission.
      </p>

      <h2>Who we share it with</h2>
      <p>
        <strong>We do not sell or share your personal information</strong>{" "}
        for advertising or for money. We use a small number of service
        providers who process information on our behalf:
      </p>
      <ul>
        <li>
          <strong>Vercel</strong> hosts this website.
        </li>
        <li>
          <strong>FormSubmit</strong> (formsubmit.co) delivers form
          submissions to our email inbox.
        </li>
        <li>
          <strong>Google Maps</strong> displays the embedded office map. Google
          may set its own cookies when the map loads, under{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google&apos;s Privacy Policy
          </a>
          .
        </li>
      </ul>
      <p>
        We may also disclose information when required by law, court order,
        or the rules of professional conduct that govern attorneys.
      </p>

      <h2>Cookies</h2>
      <p>
        This site does not set tracking or advertising cookies. Third-party
        content we embed (such as Google Maps) may set its own cookies, which
        you can block or delete in your browser settings without affecting
        how the rest of the site works.
      </p>

      <h2>Do Not Track</h2>
      <p>
        Because we don&apos;t track visitors across websites, we don&apos;t
        respond differently to browser &ldquo;Do Not Track&rdquo; signals.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep inquiry information as long as needed to respond to you, and
        longer if you become a client or if we are required to keep records
        (for example, to check for conflicts of interest).
      </p>

      <h2>Security</h2>
      <p>
        The site is served over an encrypted (HTTPS) connection. No method
        of transmission over the internet is completely secure, so please do
        not send confidential or sensitive details through the website.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        You can ask us to tell you what information we have about you,
        correct it, or delete it (subject to our legal and professional
        record-keeping duties) by emailing{" "}
        <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a> or calling{" "}
        <a href={`tel:${FIRM.phoneRaw}`}>{FIRM.phone}</a>. Residents of
        certain states, including California, may have additional rights
        under their state&apos;s privacy laws, and we will honor applicable
        requests.
      </p>

      <h2>Children</h2>
      <p>
        This site is not directed to children under 13, and we do not
        knowingly collect information from them.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy. The effective date at the top of the page
        shows when it last changed.
      </p>

      <h2>Contact</h2>
      <p>
        {FIRM.legalName}
        <br />
        {FIRM.address.full}
        <br />
        <a href={`tel:${FIRM.phoneRaw}`}>{FIRM.phone}</a> &middot;{" "}
        <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>
      </p>
    </LegalPage>
  );
}
