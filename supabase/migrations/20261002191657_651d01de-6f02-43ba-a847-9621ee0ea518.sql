CREATE POLICY "Anyone can read tutor photos" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'tutor-photos');
CREATE POLICY "Teachers upload own tutor photo" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'tutor-photos' AND (storage.foldername(name))[1] = auth.uid()::text AND (public.has_role(auth.uid(),'teacher') OR public.has_role(auth.uid(),'admin')));
CREATE POLICY "Teachers replace own tutor photo" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'tutor-photos' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Teachers delete own tutor photo" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'tutor-photos' AND (storage.foldername(name))[1] = auth.uid()::text);