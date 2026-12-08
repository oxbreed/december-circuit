import "server-only";

const inbox = "hello@dirtydecember.info";
const approvals = "https://www.dirtydecember.info/admin?section=approvals&tab=pending";

type PendingSubmission = {
  kind: string;
  event_name?: string;
  product_name?: string;
  business_name?: string;
};

/** Best-effort notification; saving the pending submission is always authoritative. */
export async function alertPendingSubmission(row: PendingSubmission): Promise<void> {
  const key = process.env.BREVO_API_KEY?.trim();
  const from = process.env.SUBMISSION_ALERT_FROM_EMAIL?.trim();
  if (!key || !from || !/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(from)) return;

  const name = (row.event_name ?? row.product_name ?? row.business_name ?? "Untitled submission")
    .replace(/[\r\n\t]+/g, " ")
    .trim();
  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        sender: { name: "Dirty December Alerts", email: from },
        to: [{ email: inbox }],
        subject: "Dirty December submission needs review",
        textContent: `New ${row.kind} submission: ${name}\n\nReview it in Pending Approvals: ${approvals}`,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) console.warn("Dirty December submission alert rejected", response.status);
  } catch {
    // Do not log private submission content, configuration, or provider response bodies.
    console.warn("Dirty December submission alert request failed");
  }
}
