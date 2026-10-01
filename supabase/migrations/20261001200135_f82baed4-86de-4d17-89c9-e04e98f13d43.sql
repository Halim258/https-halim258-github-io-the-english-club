GRANT SELECT ON public.club_events TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.club_events TO authenticated;
GRANT ALL ON public.club_events TO service_role;

GRANT SELECT ON public.schedule_group_feed TO anon, authenticated;
GRANT ALL ON public.schedule_group_feed TO service_role;