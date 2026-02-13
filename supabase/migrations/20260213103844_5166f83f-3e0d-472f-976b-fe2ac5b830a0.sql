
-- Create bookings table
CREATE TABLE public.bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  psychologist_id TEXT NOT NULL,
  booking_date DATE NOT NULL,
  booking_time TEXT NOT NULL,
  service_slug TEXT NOT NULL,
  session_type TEXT NOT NULL CHECK (session_type IN ('fizica', 'online')),
  client_last_name TEXT NOT NULL,
  client_first_name TEXT NOT NULL,
  client_phone TEXT NOT NULL,
  client_email TEXT NOT NULL,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('card', 'transfer')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (psychologist_id, booking_date, booking_time)
);

-- Enable RLS
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Admin full access
CREATE POLICY "Admins have full access to bookings"
ON public.bookings
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Public view for booked slots (no PII exposed)
CREATE VIEW public.booked_slots AS
SELECT psychologist_id, booking_date, booking_time
FROM public.bookings;

-- Grant access to anon/authenticated for the view
GRANT SELECT ON public.booked_slots TO anon, authenticated;

-- RLS policy: allow service role inserts (via edge function)
-- The edge function uses service_role_key so it bypasses RLS
