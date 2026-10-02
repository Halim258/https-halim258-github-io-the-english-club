CREATE TABLE public.tutor_profiles (
  teacher_id uuid PRIMARY KEY DEFAULT auth.uid(),
  bio text CHECK (length(bio) <= 1000),
  specialties text CHECK (length(specialties) <= 200),
  photo_url text CHECK (length(photo_url) <= 500),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.tutor_profiles TO anon;
GRANT SELECT, INSERT, UPDATE ON public.tutor_profiles TO authenticated;
GRANT ALL ON public.tutor_profiles TO service_role;
ALTER TABLE public.tutor_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view tutor profiles" ON public.tutor_profiles FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Teachers create own profile" ON public.tutor_profiles FOR INSERT TO authenticated
  WITH CHECK (teacher_id = auth.uid() AND (public.has_role(auth.uid(),'teacher') OR public.has_role(auth.uid(),'admin')));
CREATE POLICY "Teachers or admins edit profile" ON public.tutor_profiles FOR UPDATE TO authenticated
  USING (teacher_id = auth.uid() OR public.has_role(auth.uid(),'admin'));

CREATE TABLE public.tutor_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id uuid NOT NULL,
  student_id uuid NOT NULL DEFAULT auth.uid(),
  rating int NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text CHECK (length(comment) <= 800),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (teacher_id, student_id)
);
GRANT SELECT, DELETE ON public.tutor_reviews TO authenticated;
GRANT ALL ON public.tutor_reviews TO service_role;
ALTER TABLE public.tutor_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own or admin can delete review" ON public.tutor_reviews FOR DELETE TO authenticated
  USING (student_id = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "Own review visible" ON public.tutor_reviews FOR SELECT TO authenticated USING (student_id = auth.uid());

CREATE OR REPLACE FUNCTION public.review_tutor(_teacher_id uuid, _rating int, _comment text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Please sign in'; END IF;
  IF _rating NOT BETWEEN 1 AND 5 THEN RAISE EXCEPTION 'Rating must be 1 to 5'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.lesson_bookings WHERE student_id = auth.uid() AND teacher_id = _teacher_id AND status = 'confirmed') THEN
    RAISE EXCEPTION 'You can review a teacher after a confirmed lesson';
  END IF;
  INSERT INTO public.tutor_reviews(teacher_id, student_id, rating, comment)
  VALUES (_teacher_id, auth.uid(), _rating, nullif(left(trim(coalesce(_comment,'')),800),''))
  ON CONFLICT (teacher_id, student_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = now();
END $$;
REVOKE EXECUTE ON FUNCTION public.review_tutor(uuid,int,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.review_tutor(uuid,int,text) TO authenticated;

CREATE OR REPLACE FUNCTION public.get_tutor_reviews(_teacher_id uuid)
RETURNS TABLE(id uuid, rating int, comment text, student_name text, created_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT r.id, r.rating, r.comment, coalesce(split_part(p.full_name,' ',1),'Student'), r.created_at
  FROM public.tutor_reviews r LEFT JOIN public.profiles p ON p.id = r.student_id
  WHERE r.teacher_id = _teacher_id ORDER BY r.created_at DESC LIMIT 50
$$;
GRANT EXECUTE ON FUNCTION public.get_tutor_reviews(uuid) TO anon, authenticated;

DROP FUNCTION public.get_tutors();
CREATE FUNCTION public.get_tutors()
RETURNS TABLE(id uuid, full_name text, avatar_url text, bio text, specialties text, avg_rating numeric, review_count int)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.id, p.full_name, coalesce(tp.photo_url, p.avatar_url), tp.bio, tp.specialties,
    (SELECT round(avg(rating)::numeric,1) FROM public.tutor_reviews r WHERE r.teacher_id = p.id),
    (SELECT count(*)::int FROM public.tutor_reviews r WHERE r.teacher_id = p.id)
  FROM public.profiles p LEFT JOIN public.tutor_profiles tp ON tp.teacher_id = p.id
  WHERE EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = p.id AND r.role = 'teacher')
$$;
GRANT EXECUTE ON FUNCTION public.get_tutors() TO anon, authenticated;