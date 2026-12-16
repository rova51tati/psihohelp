DROP POLICY "Anyone can read email templates" ON public.email_templates;

CREATE POLICY "Admins can read email templates"
ON public.email_templates
FOR SELECT
TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin'::app_role)));