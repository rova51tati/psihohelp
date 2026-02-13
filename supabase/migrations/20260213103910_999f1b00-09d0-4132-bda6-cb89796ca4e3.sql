
-- Fix security definer view - recreate with SECURITY INVOKER
DROP VIEW IF EXISTS public.booked_slots;
CREATE VIEW public.booked_slots
WITH (security_invoker = true)
AS SELECT psychologist_id, booking_date, booking_time FROM public.bookings;

-- Grant access
GRANT SELECT ON public.booked_slots TO anon, authenticated;

-- Allow anon/authenticated to SELECT from bookings (needed for the view with security_invoker)
CREATE POLICY "Anyone can read booked slots"
ON public.bookings
FOR SELECT
USING (true);
