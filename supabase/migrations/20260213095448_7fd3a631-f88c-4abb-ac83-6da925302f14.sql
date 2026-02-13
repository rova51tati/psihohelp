
-- Create service_prices table for admin-managed pricing
CREATE TABLE public.service_prices (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  price INTEGER NOT NULL,
  duration INTEGER NOT NULL DEFAULT 50
);

-- Enable RLS
ALTER TABLE public.service_prices ENABLE ROW LEVEL SECURITY;

-- Anyone can read prices (they're displayed publicly)
CREATE POLICY "Anyone can read service prices"
ON public.service_prices
FOR SELECT
USING (true);

-- Insert default prices
INSERT INTO public.service_prices (slug, title, price, duration) VALUES
  ('psihologie-clinica', 'Psihologie clinică', 250, 50),
  ('consiliere-1-la-1', 'Consiliere 1 la 1', 200, 50),
  ('ateliere-dezvoltare-personala', 'Ateliere de dezvoltare personală', 150, 50),
  ('grupuri-suport-adulti', 'Grupuri Suport Adulți', 100, 50),
  ('consiliere-dependente', 'Consiliere în dependențe', 200, 50);
