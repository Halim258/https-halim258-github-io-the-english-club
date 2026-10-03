ALTER TABLE public.tutor_profiles
  ADD COLUMN IF NOT EXISTS display_name text CHECK (display_name IS NULL OR length(display_name) <= 100),
  ADD COLUMN IF NOT EXISTS standalone boolean NOT NULL DEFAULT false;
GRANT SELECT ON public.tutor_profiles TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.tutor_profiles TO authenticated;

CREATE POLICY "Admins create tutor profiles" ON public.tutor_profiles FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins delete tutor profiles" ON public.tutor_profiles FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(),'admin'));

CREATE POLICY "Admins upload tutor media" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id IN ('tutor-photos','tutor-videos') AND public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins replace tutor media" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id IN ('tutor-photos','tutor-videos') AND public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins delete tutor media" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id IN ('tutor-photos','tutor-videos') AND public.has_role(auth.uid(),'admin'));
CREATE POLICY "Anyone can read tutor videos" ON storage.objects FOR SELECT
  USING (bucket_id = 'tutor-videos');

DROP FUNCTION IF EXISTS public.get_tutors();
CREATE FUNCTION public.get_tutors()
RETURNS TABLE(id uuid, full_name text, avatar_url text, bio text, specialties text, avg_rating numeric, review_count integer,
  video_url text, headline text, languages text, student_count integer, lesson_count integer, has_account boolean, is_listed boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH ids AS (
    SELECT r.user_id AS id FROM public.user_roles r WHERE r.role = 'teacher'
    UNION SELECT tp.teacher_id FROM public.tutor_profiles tp WHERE tp.standalone
  )
  SELECT ids.id, coalesce(tp.display_name, p.full_name), coalesce(tp.photo_url, p.avatar_url), tp.bio, tp.specialties,
    (SELECT round(avg(r.rating)::numeric, 1) FROM public.tutor_reviews r WHERE r.teacher_id = ids.id),
    (SELECT count(*)::int FROM public.tutor_reviews r WHERE r.teacher_id = ids.id),
    tp.video_url, tp.headline, tp.languages,
    (SELECT count(DISTINCT b.student_id)::int FROM public.lesson_bookings b WHERE b.teacher_id = ids.id AND b.status = 'confirmed'),
    (SELECT count(*)::int FROM public.lesson_bookings b WHERE b.teacher_id = ids.id AND b.status = 'confirmed'),
    p.id IS NOT NULL, coalesce(tp.is_listed, true)
  FROM ids
  LEFT JOIN public.profiles p ON p.id = ids.id
  LEFT JOIN public.tutor_profiles tp ON tp.teacher_id = ids.id
  WHERE coalesce(tp.is_listed, true) OR public.has_role(auth.uid(),'admin')
$$;
GRANT EXECUTE ON FUNCTION public.get_tutors() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.book_tutor_package(_teacher_id uuid, _mode text, _payment_method text, _payment_ref text, _note text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_id uuid;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Please sign in'; END IF;
  IF _mode NOT IN ('online','club') OR _payment_method NOT IN ('instapay','vodafone_cash') THEN RAISE EXCEPTION 'Invalid choice'; END IF;
  IF length(trim(coalesce(_payment_ref,''))) < 3 OR length(_payment_ref) > 100 THEN RAISE EXCEPTION 'Enter the payment reference'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _teacher_id AND role = 'teacher')
     AND NOT EXISTS (SELECT 1 FROM public.tutor_profiles WHERE teacher_id = _teacher_id AND standalone AND is_listed) THEN
    RAISE EXCEPTION 'Tutor not found'; END IF;
  INSERT INTO public.tutor_packages(student_id, teacher_id, mode, payment_method, payment_ref, note)
  VALUES (auth.uid(), _teacher_id, _mode, _payment_method, trim(_payment_ref), left(_note, 500)) RETURNING id INTO v_id;
  IF EXISTS (SELECT 1 FROM public.profiles WHERE id = _teacher_id) THEN
    INSERT INTO public.notifications(user_id, title, message, type, link)
    VALUES (_teacher_id, 'New 8-class package', 'A student paid for an 8-class package. Check the payment and confirm.', 'booking', '/book-tutor');
  END IF;
  PERFORM public.notify_admins('New 8-class package', 'A student paid for a tutor package. Check the payment and confirm.', 'booking', '/book-tutor');
  RETURN v_id;
END $$;