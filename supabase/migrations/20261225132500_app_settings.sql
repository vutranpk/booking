-- Shared Application Settings (e.g. Warehouse Label Common Defaults)
-- Syncs global configuration across PC & Mobile via Supabase Cloud.

create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.app_settings enable row level security;

drop policy if exists "Authenticated users can read app_settings" on public.app_settings;
create policy "Authenticated users can read app_settings"
  on public.app_settings
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated users can manage app_settings" on public.app_settings;
create policy "Authenticated users can manage app_settings"
  on public.app_settings
  for all
  to authenticated
  using (true)
  with check (true);
