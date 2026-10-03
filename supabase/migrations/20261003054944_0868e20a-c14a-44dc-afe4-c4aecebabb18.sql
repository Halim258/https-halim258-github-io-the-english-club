CREATE POLICY "Admins add slots for any tutor" ON public.tutor_slots FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(),'admin'));