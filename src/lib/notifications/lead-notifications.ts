import type { PersistedLead } from "@/lib/validators/lead";

export async function notifyLeadOwner(lead: PersistedLead) {
  void lead;

  const hasFutureEmailConfig =
    Boolean(process.env.RESEND_API_KEY) && Boolean(process.env.EMAIL_FROM) && Boolean(process.env.OWNER_EMAIL);

  if (!hasFutureEmailConfig) {
    return { skipped: true };
  }

  // Resend integration can be added here without changing the API route contract.
  return { skipped: true };
}
