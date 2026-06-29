import { google } from "googleapis";
import type { PersistedLead } from "@/lib/validators/lead";

function getPrivateKey() {
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!privateKey) {
    return undefined;
  }

  return privateKey
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\\n/g, "\n")
    .replace(/\r\n/g, "\n");
}

export async function syncLeadToGoogleSheets(lead: PersistedLead) {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = getPrivateKey();
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;

  if (!clientEmail || !privateKey || !spreadsheetId) {
    throw new Error("Google Sheets environment variables are not configured");
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Leads!A:N",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [
        [
          lead.created_at,
          lead.id,
          lead.first_name,
          lead.last_name,
          lead.email,
          lead.phone || "",
          lead.service,
          lead.message,
          lead.language,
          lead.source_page,
          lead.consent ? "yes" : "no",
          lead.google_sheet_synced ? "yes" : "no",
          lead.google_sheet_error || "",
          "website",
        ],
      ],
    },
  });
}
