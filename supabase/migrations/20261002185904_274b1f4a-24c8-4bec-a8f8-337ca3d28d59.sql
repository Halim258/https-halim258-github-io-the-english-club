DROP POLICY IF EXISTS "Anyone can view the group schedule feed" ON public.schedule_group_feed;
REVOKE SELECT ON public.schedule_group_feed FROM anon;
CREATE POLICY "Staff can view the group schedule feed" ON public.schedule_group_feed FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'secretary'));