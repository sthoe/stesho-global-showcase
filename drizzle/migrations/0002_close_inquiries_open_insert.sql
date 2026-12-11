DROP POLICY IF EXISTS "Anyone can submit an inquiry" ON public.inquiries;
REVOKE INSERT ON public.inquiries FROM anon, authenticated;
COMMENT ON TABLE public.inquiries IS 'DEPRECATED: inquiries are now sent by email; table is locked.';