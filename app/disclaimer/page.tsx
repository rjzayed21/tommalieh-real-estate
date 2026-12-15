import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { FIRM } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Legal Disclaimer",
  description: `Attorney advertising disclaimer for the ${FIRM.name} website.`,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPage title="Legal Disclaimer" path="/disclaimer">
      <h2>Attorney advertising</h2>
      <p>
        This website may be considered attorney advertising under the
        Illinois Rules of Professional Conduct. The attorney responsible for
        its content is {FIRM.attorney}, {FIRM.legalName},{" "}
        {FIRM.address.full}.
      </p>

      <h2>Not legal advice</h2>
      <p>
        The information on this site is general and educational. It is not
        legal advice and should not be relied on as a substitute for advice
        from a licensed attorney about your specific situation. Every real
        estate matter turns on its own facts, documents, and deadlines.
      </p>

      <h2>No attorney&ndash;client relationship</h2>
      <p>
        Visiting this site, reading its content, submitting a form, or
        contacting us by phone, text, or email does not create an
        attorney&ndash;client relationship. We become your attorneys only
        after we have checked for conflicts of interest and both of us have
        signed a written engagement agreement.
      </p>

      <h2>Confidential information</h2>
      <p>
        Until we have agreed to represent you, please do not send us
        confidential or time-sensitive information. Information sent before
        that point may not be treated as privileged or confidential, and
        sending it does not mean we will take your case.
      </p>

      <h2>No guarantee of results</h2>
      <p>
        Any description of past matters or client experiences does not
        guarantee or predict a similar outcome. Results depend on the facts
        of each case.
      </p>

      <h2>Licensed in Illinois</h2>
      <p>
        {FIRM.attorney} is licensed to practice law in Illinois. This site is
        not intended to solicit clients for matters outside Illinois.
      </p>
    </LegalPage>
  );
}
