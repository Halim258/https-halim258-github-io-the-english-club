ALTER TABLE public.tutor_profiles ADD COLUMN IF NOT EXISTS is_listed boolean NOT NULL DEFAULT true;

CREATE OR REPLACE FUNCTION public.get_tutors()
RETURNS TABLE(id uuid, full_name text, avatar_url text, bio text, specialties text, avg_rating numeric, review_count int)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.id, p.full_name, coalesce(tp.photo_url, p.avatar_url), tp.bio, tp.specialties,
    (SELECT round(avg(rating)::numeric,1) FROM public.tutor_reviews r WHERE r.teacher_id = p.id),
    (SELECT count(*)::int FROM public.tutor_reviews r WHERE r.teacher_id = p.id)
  FROM public.profiles p LEFT JOIN public.tutor_profiles tp ON tp.teacher_id = p.id
  WHERE EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = p.id AND r.role = 'teacher')
    AND coalesce(tp.is_listed, true)
$$;

GRANT EXECUTE ON FUNCTION public.get_tutors() TO anon, authenticated;

INSERT INTO public.tutor_profiles (teacher_id, is_listed)
VALUES ('b979f860-d9f5-4609-99ee-8a1262b81fa0', false)
ON CONFLICT (teacher_id) DO UPDATE SET is_listed = false, updated_at = now();