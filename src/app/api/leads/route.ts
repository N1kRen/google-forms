import { NextResponse } from "next/server";
import { syncLeadToGoogleSheets } from "@/lib/google-sheets/sync-lead";
import { saveLead, updateLeadSheetStatus } from "@/lib/leads/repository";
import { notifyLeadOwner } from "@/lib/notifications/lead-notifications";
import { leadSchema } from "@/lib/validators/lead";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Validation failed" }, { status: 400 });
  }

  if (parsed.data.company) {
    return NextResponse.json({ ok: true, message: "Request accepted" });
  }

  try {
    const lead = await saveLead(parsed.data);

    try {
      await syncLeadToGoogleSheets(lead);
      await updateLeadSheetStatus(lead.id, true);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Google Sheets sync failed";
      await updateLeadSheetStatus(lead.id, false, message);
    }

    await notifyLeadOwner(lead);

    return NextResponse.json({ ok: true, message: "Lead saved" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to save lead";
    return NextResponse.json({ ok: false, message }, { status: 503 });
  }
}
