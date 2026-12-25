-- Companies Master Data & Per-Company QR Configuration
-- Syncs company profiles, brand logos (SVG/PNG), and QR styling across PC & Mobile.

create table if not exists public.companies (
  id text primary key,
  name text not null,
  short_name text not null default '',
  code text not null default '',
  tax_code text not null default '',
  phone text not null default '',
  email text not null default '',
  website text not null default '',
  address text not null default '',
  brand_logo text not null default '',
  qr_config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.companies enable row level security;

drop policy if exists "Authenticated users can read companies" on public.companies;
create policy "Authenticated users can read companies"
  on public.companies
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated users can manage companies" on public.companies;
create policy "Authenticated users can manage companies"
  on public.companies
  for all
  to authenticated
  using (true)
  with check (true);
