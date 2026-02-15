
-- Create email_templates table to store editable email content
CREATE TABLE public.email_templates (
  id TEXT PRIMARY KEY,
  subject TEXT NOT NULL,
  heading TEXT NOT NULL,
  body_html TEXT NOT NULL,
  disclaimer TEXT NOT NULL,
  cta_text TEXT NOT NULL,
  cta_url TEXT NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.email_templates ENABLE ROW LEVEL SECURITY;

-- Anyone can read (edge function needs this)
CREATE POLICY "Anyone can read email templates"
ON public.email_templates
FOR SELECT
USING (true);

-- Only admins can modify
CREATE POLICY "Admins can update email templates"
ON public.email_templates
FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert email templates"
ON public.email_templates
FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete email templates"
ON public.email_templates
FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Insert default template
INSERT INTO public.email_templates (id, subject, heading, body_html, disclaimer, cta_text, cta_url) VALUES (
  'test-results',
  'Rezultat {{testName}}',
  'Rezultat {{testName}}',
  '',
  'Acest rezultat este orientativ și nu înlocuiește consultul cu un profesionist. Pentru o evaluare completă, vă recomandăm să programați o consultație.',
  'Programează o consultație',
  'https://evapsihologie.lovable.app/programare'
);
