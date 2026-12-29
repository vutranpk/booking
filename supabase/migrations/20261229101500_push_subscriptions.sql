-- Web Push Subscriptions for PWA Lock-Screen Notifications (Android / iOS 16.4+)
-- Stores browser PushSubscription endpoints per authenticated user device.

create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_email text not null,
  tech_id text,
  role text,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  device_label text,
  user_agent text,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists idx_push_subscriptions_user_email
  on public.push_subscriptions (lower(user_email));

create index if not exists idx_push_subscriptions_tech_id
  on public.push_subscriptions (tech_id);

alter table public.push_subscriptions enable row level security;

drop policy if exists "Users can manage own push subscriptions" on public.push_subscriptions;
create policy "Users can manage own push subscriptions"
  on public.push_subscriptions
  for all
  to authenticated
  using (lower(user_email) = lower(coalesce(auth.jwt() ->> 'email', '')))
  with check (lower(user_email) = lower(coalesce(auth.jwt() ->> 'email', '')));
