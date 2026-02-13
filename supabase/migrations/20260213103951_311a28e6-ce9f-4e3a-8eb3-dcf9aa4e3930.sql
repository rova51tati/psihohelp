
-- Remove the public SELECT policy (exposes PII)
DROP POLICY IF EXISTS "Anyone can read booked slots" ON public.bookings;

-- Drop the view (no longer needed, we'll use an edge function)
DROP VIEW IF EXISTS public.booked_slots;
