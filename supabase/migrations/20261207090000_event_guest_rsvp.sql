-- ==============================================================================
-- K-WORKSPACE: EVENT GUEST DIRECTORY, TELE-RSVP & FEEDBACK MODULE
-- Tables: guests, events, event_guests, guest_call_logs
-- ==============================================================================

-- 1. MASTER GUEST DIRECTORY (Danh ba khach moi goc cua Sep)
CREATE TABLE IF NOT EXISTS public.guests (
  guest_id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  email TEXT DEFAULT '',
  company TEXT DEFAULT '',
  job_title TEXT DEFAULT '',
  tier TEXT NOT NULL DEFAULT '',
  custom_fields JSONB NOT NULL DEFAULT '[]'::jsonb,
  static_notes TEXT DEFAULT '',
  created_by TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_guests_tier ON public.guests(tier);
CREATE INDEX IF NOT EXISTS idx_guests_phone ON public.guests(phone);

-- 2. EVENTS (Danh sach su kien / hoat dong)
CREATE TABLE IF NOT EXISTS public.events (
  event_id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  event_date DATE NOT NULL,
  start_time TIME NOT NULL DEFAULT '08:30:00',
  end_time TIME NOT NULL DEFAULT '11:30:00',
  location TEXT DEFAULT '',
  target_capacity INT NOT NULL DEFAULT 50,
  status TEXT NOT NULL DEFAULT 'INVITING' CHECK (status IN ('PLANNING', 'INVITING', 'UPCOMING', 'COMPLETED', 'CANCELLED')),
  invite_script TEXT DEFAULT '',
  description TEXT DEFAULT '',
  created_by TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_events_date ON public.events(event_date DESC);

-- 3. EVENT GUEST ROSTER (Khach moi cua tung su kien + RSVP + Y kien)
CREATE TABLE IF NOT EXISTS public.event_guests (
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL REFERENCES public.events(event_id) ON DELETE CASCADE,
  guest_id TEXT NOT NULL REFERENCES public.guests(guest_id) ON DELETE CASCADE,
  rsvp_status TEXT NOT NULL DEFAULT 'CHUA_GOI' CHECK (rsvp_status IN ('CHUA_GOI', 'THAM_GIA', 'CAN_NHAC', 'HEN_GOI_LAI', 'KHONG_NGHE_MAY', 'TU_CHOI')),
  companion_count INT NOT NULL DEFAULT 0,
  sentiment TEXT NOT NULL DEFAULT 'neutral' CHECK (sentiment IN ('positive', 'neutral', 'negative')),
  decline_reason TEXT DEFAULT '',
  special_tags TEXT[] DEFAULT '{}',
  feedback_summary TEXT DEFAULT '',
  callback_at TIMESTAMPTZ,
  call_attempts INT NOT NULL DEFAULT 0,
  assigned_caller_email TEXT DEFAULT '',
  last_called_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (event_id, guest_id)
);

CREATE INDEX IF NOT EXISTS idx_event_guests_event ON public.event_guests(event_id);
CREATE INDEX IF NOT EXISTS idx_event_guests_status ON public.event_guests(event_id, rsvp_status);

-- 4. CALL HISTORY LOGS (Lich su tung lan goi dien)
CREATE TABLE IF NOT EXISTS public.guest_call_logs (
  log_id TEXT PRIMARY KEY,
  event_guest_id TEXT NOT NULL REFERENCES public.event_guests(id) ON DELETE CASCADE,
  event_id TEXT NOT NULL REFERENCES public.events(event_id) ON DELETE CASCADE,
  caller_email TEXT DEFAULT '',
  caller_name TEXT DEFAULT '',
  outcome TEXT NOT NULL,
  note TEXT DEFAULT '',
  called_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_guest_call_logs_event_guest ON public.guest_call_logs(event_guest_id, called_at DESC);

-- 5. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guest_call_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Staff can manage guests" ON public.guests;
CREATE POLICY "Staff can manage guests" ON public.guests
  FOR ALL TO authenticated
  USING (public.current_user_role() IN ('admin', 'approver', 'requester'))
  WITH CHECK (public.current_user_role() IN ('admin', 'approver', 'requester'));

DROP POLICY IF EXISTS "Staff can manage events" ON public.events;
CREATE POLICY "Staff can manage events" ON public.events
  FOR ALL TO authenticated
  USING (public.current_user_role() IN ('admin', 'approver', 'requester'))
  WITH CHECK (public.current_user_role() IN ('admin', 'approver', 'requester'));

DROP POLICY IF EXISTS "Staff can manage event_guests" ON public.event_guests;
CREATE POLICY "Staff can manage event_guests" ON public.event_guests
  FOR ALL TO authenticated
  USING (public.current_user_role() IN ('admin', 'approver', 'requester'))
  WITH CHECK (public.current_user_role() IN ('admin', 'approver', 'requester'));

DROP POLICY IF EXISTS "Staff can manage guest_call_logs" ON public.guest_call_logs;
CREATE POLICY "Staff can manage guest_call_logs" ON public.guest_call_logs
  FOR ALL TO authenticated
  USING (public.current_user_role() IN ('admin', 'approver', 'requester'))
  WITH CHECK (public.current_user_role() IN ('admin', 'approver', 'requester'));
