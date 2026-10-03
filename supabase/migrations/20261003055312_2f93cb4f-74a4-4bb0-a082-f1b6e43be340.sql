CREATE OR REPLACE FUNCTION public.review_tutor(_teacher_id uuid, _rating integer, _comment text)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $function$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Please sign in'; END IF;
  IF _rating NOT BETWEEN 1 AND 5 THEN RAISE EXCEPTION 'Rating must be 1 to 5'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.lesson_bookings WHERE student_id = auth.uid() AND teacher_id = _teacher_id AND status IN ('confirmed','attended')) THEN
    RAISE EXCEPTION 'You can review a teacher after a confirmed lesson';
  END IF;
  INSERT INTO public.tutor_reviews(teacher_id, student_id, rating, comment)
  VALUES (_teacher_id, auth.uid(), _rating, nullif(left(trim(coalesce(_comment,'')),800),''))
  ON CONFLICT (teacher_id, student_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = now();
END $function$;

CREATE OR REPLACE FUNCTION public.get_tutors()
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
    (SELECT count(DISTINCT b.student_id)::int FROM public.lesson_bookings b WHERE b.teacher_id = ids.id AND b.status IN ('confirmed','attended')),
    (SELECT count(*)::int FROM public.lesson_bookings b WHERE b.teacher_id = ids.id AND b.status IN ('confirmed','attended')),
    p.id IS NOT NULL, coalesce(tp.is_listed, true)
  FROM ids
  LEFT JOIN public.profiles p ON p.id = ids.id
  LEFT JOIN public.tutor_profiles tp ON tp.teacher_id = ids.id
  WHERE coalesce(tp.is_listed, true) OR public.has_role(auth.uid(),'admin')
$$;