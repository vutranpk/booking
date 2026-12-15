-- ==============================================================================
-- ADD DELEGATE (NGƯỜI ĐI THAY) FIELDS TO public.event_guests
-- ==============================================================================
ALTER TABLE public.event_guests
  ADD COLUMN IF NOT EXISTS delegate_name TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS delegate_contact TEXT DEFAULT '';
