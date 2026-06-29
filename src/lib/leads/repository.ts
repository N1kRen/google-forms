import { getSupabaseAdmin } from "@/lib/supabase/server";
import type { LeadInput, PersistedLead } from "@/lib/validators/lead";

export class LeadPersistenceError extends Error {
  constructor(message = "Lead persistence is not configured") {
    super(message);
    this.name = "LeadPersistenceError";
  }
}

export async function saveLead(input: LeadInput): Promise<PersistedLead> {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    throw new LeadPersistenceError();
  }

  const { data, error } = await supabase
    .from("leads")
    .insert({
      first_name: input.firstName,
      last_name: input.lastName,
      email: input.email,
      phone: input.phone || null,
      service: input.service,
      message: input.message,
      language: input.language,
      source_page: input.sourcePage,
      consent: input.consent,
    })
    .select("*")
    .single();

  if (error || !data) {
    throw new LeadPersistenceError(error?.message || "Unable to save lead");
  }

  return data;
}

export async function updateLeadSheetStatus(id: string, synced: boolean, errorMessage?: string) {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return;
  }

  await supabase
    .from("leads")
    .update({
      google_sheet_synced: synced,
      google_sheet_error: synced ? null : errorMessage || "Unknown Google Sheets error",
    })
    .eq("id", id);
}
