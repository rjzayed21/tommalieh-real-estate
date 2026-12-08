import { FIRM } from "./constants";

export type LeadPayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  caseType: string;
  message: string;
  source: string;
};

/**
 * Sends a lead to the firm inbox via FormSubmit (https://formsubmit.co).
 * The first submission triggers a one-time activation email to FIRM.email;
 * nothing is delivered until that link is clicked.
 */
export async function submitLead(lead: LeadPayload): Promise<void> {
  const res = await fetch(`https://formsubmit.co/ajax/${FIRM.email}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: `New ${lead.caseType || "website"} inquiry — ${lead.firstName} ${lead.lastName}`,
      _template: "table",
      _replyto: lead.email,
      Name: `${lead.firstName} ${lead.lastName}`.trim(),
      Phone: lead.phone,
      Email: lead.email,
      "Case Type": lead.caseType,
      Message: lead.message,
      "Submitted From": lead.source,
    }),
  });

  const data = (await res.json().catch(() => null)) as
    | { success?: string | boolean; message?: string }
    | null;

  if (!res.ok || !data || String(data.success) !== "true") {
    throw new Error(data?.message || `Submission failed (${res.status})`);
  }
}
