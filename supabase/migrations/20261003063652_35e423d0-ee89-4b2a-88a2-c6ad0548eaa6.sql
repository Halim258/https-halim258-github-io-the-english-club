DROP POLICY IF EXISTS "Anyone can view tutor slots" ON public.tutor_slots;
CREATE POLICY "Signed-in users can view tutor slots" ON public.tutor_slots FOR SELECT TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE SELECT ON public.tutor_slots FROM anon;

DROP POLICY IF EXISTS "Anyone can view tutor profiles" ON public.tutor_profiles;
CREATE POLICY "Tutors and staff can view tutor profiles" ON public.tutor_profiles FOR SELECT TO authenticated
USING (teacher_id = auth.uid() OR public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'secretary'));
REVOKE SELECT ON public.tutor_profiles FROM anon;

DROP POLICY IF EXISTS "Anyone can read tutor photos" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can read tutor videos" ON storage.objects;
CREATE POLICY "Owners and admins read tutor media" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id IN ('tutor-photos','tutor-videos') AND ((storage.foldername(name))[1] = auth.uid()::text OR public.has_role(auth.uid(), 'admin')));