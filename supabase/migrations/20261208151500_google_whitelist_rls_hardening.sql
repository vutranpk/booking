-- ==============================================================================
-- GOOGLE SSO WHITELIST RLS HARDENING
-- Ensures authenticated Google users NOT in public.users or active public.technicians
-- (i.e. current_user_role() IS NULL) cannot read authenticated tables.
-- ==============================================================================

DROP POLICY IF EXISTS "Authenticated users can read profiles" ON public.users;
CREATE POLICY "Authenticated users can read profiles"
  ON public.users
  FOR SELECT
  TO authenticated
  USING (
    public.current_user_role() IS NOT NULL
    AND (
      lower(email) = lower(auth.jwt() ->> 'email')
      OR public.current_user_role() = 'admin'
    )
  );

DROP POLICY IF EXISTS "Authenticated users can read bookings" ON public.bookings;
CREATE POLICY "Authenticated users can read bookings"
  ON public.bookings
  FOR SELECT
  TO authenticated
  USING (public.current_user_role() IS NOT NULL);

DROP POLICY IF EXISTS "Authenticated users can read technicians" ON public.technicians;
CREATE POLICY "Authenticated users can read technicians"
  ON public.technicians
  FOR SELECT
  TO authenticated
  USING (public.current_user_role() IS NOT NULL);
