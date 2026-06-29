import { z } from "zod";
import { locales } from "@/i18n/config";

export const leadSchema = z.object({
  firstName: z.string().trim().min(2).max(80),
  lastName: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  service: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(2000),
  consent: z.literal(true),
  language: z.enum(locales),
  sourcePage: z.string().trim().min(1).max(240),
  company: z.string().trim().max(0).optional().or(z.literal("")),
});

export type LeadInput = z.infer<typeof leadSchema>;

export type PersistedLead = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  service: string;
  message: string;
  language: string;
  source_page: string;
  consent: boolean;
  google_sheet_synced: boolean;
  google_sheet_error: string | null;
  created_at: string;
};
