export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      leads: {
        Row: {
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
        Insert: {
          id?: string;
          first_name: string;
          last_name: string;
          email: string;
          phone?: string | null;
          service: string;
          message: string;
          language: string;
          source_page: string;
          consent: boolean;
          google_sheet_synced?: boolean;
          google_sheet_error?: string | null;
          created_at?: string;
        };
        Update: {
          google_sheet_synced?: boolean;
          google_sheet_error?: string | null;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
