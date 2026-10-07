CREATE OR REPLACE FUNCTION public.invite_tutor(_user_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin'::app_role) THEN RAISE EXCEPTION 'Only admins can add tutors'; END IF;
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE id = _user_id) THEN RAISE EXCEPTION 'User not found'; END IF;
  INSERT INTO public.user_roles (user_id, role) VALUES (_user_id, 'teacher') ON CONFLICT (user_id, role) DO NOTHING;
  INSERT INTO public.tutor_profiles (teacher_id, display_name, is_listed, standalone, updated_at)
  VALUES (_user_id, (SELECT full_name FROM public.profiles WHERE id = _user_id), false, false, now())
  ON CONFLICT (teacher_id) DO NOTHING;
  INSERT INTO public.notifications (user_id, title, message, type, link)
  VALUES (_user_id, 'You have been invited to teach',
    'Please complete your tutor page: add your photo, headline, languages, introduction and free times. Your page will be shown to students once it is complete and approved.',
    'info', '/book-tutor#my-tutor-page');
END $$;
REVOKE ALL ON FUNCTION public.invite_tutor(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.invite_tutor(uuid) TO authenticated;