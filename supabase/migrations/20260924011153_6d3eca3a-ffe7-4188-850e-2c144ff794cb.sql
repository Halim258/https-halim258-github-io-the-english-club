DROP POLICY IF EXISTS "Authenticated users can view likes" ON public.community_likes;
CREATE POLICY "Members and staff can view likes" ON public.community_likes FOR SELECT TO authenticated
USING (auth.uid() = user_id OR public.is_current_user_member() OR public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'teacher') OR public.has_role(auth.uid(),'secretary'));
DROP POLICY IF EXISTS "Authenticated can view daily challenges" ON public.daily_challenges;
CREATE POLICY "Authenticated can view current and past challenges" ON public.daily_challenges FOR SELECT TO authenticated
USING (challenge_date <= CURRENT_DATE);