create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  service text not null,
  message text not null,
  language text not null,
  source_page text not null,
  consent boolean not null default false,
  google_sheet_synced boolean not null default false,
  google_sheet_error text,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_language_idx on public.leads (language);
create index if not exists leads_service_idx on public.leads (service);

alter table public.leads enable row level security;

create policy "Service role can manage leads"
on public.leads
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');
