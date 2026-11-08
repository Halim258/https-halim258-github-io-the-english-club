CREATE OR REPLACE FUNCTION public.award_learning_activity_xp(_activity text, _score integer DEFAULT NULL::integer)
 RETURNS TABLE(total_xp integer, current_streak integer, longest_streak integer, xp_earned integer)
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE
  v_user uuid := auth.uid();
  v_amount integer;
BEGIN
  IF v_user IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  -- Fixed, server-defined once-per-day completion awards; caller-supplied scores are ignored.
  CASE _activity
    WHEN 'writing_practice' THEN v_amount := 15;
    WHEN 'vocab_quiz' THEN v_amount := 20;
    ELSE RAISE EXCEPTION 'Unsupported learning activity';
  END CASE;
  RETURN QUERY SELECT * FROM public.apply_user_xp_award(v_user, _activity, current_date::text, v_amount);
END;
$function$;

CREATE OR REPLACE FUNCTION public.log_course_seconds(_level_id text, _seconds integer)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE
  v_user uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'utc')::date;
  v_last timestamptz;
  v_allowed integer;
BEGIN
  IF v_user IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF _seconds IS NULL OR _seconds <= 0 OR _seconds > 600 THEN RAISE EXCEPTION 'Invalid duration'; END IF;
  IF _level_id IS NULL OR length(_level_id) = 0 OR length(_level_id) > 60 THEN RAISE EXCEPTION 'Invalid course'; END IF;
  -- Credit can never exceed real elapsed time since the user's last credit (any course).
  SELECT max(updated_at) INTO v_last FROM public.course_study_time WHERE user_id = v_user AND study_date >= v_today - 1;
  IF v_last IS NOT NULL THEN
    v_allowed := LEAST(_seconds, GREATEST(0, floor(extract(epoch FROM now() - v_last))::int + 15));
  ELSE
    v_allowed := LEAST(_seconds, 60);
  END IF;
  IF v_allowed <= 0 THEN RETURN; END IF;
  INSERT INTO public.course_study_time (user_id, level_id, study_date, seconds)
  VALUES (v_user, _level_id, v_today, v_allowed)
  ON CONFLICT (user_id, level_id, study_date) DO UPDATE
    SET seconds = LEAST(public.course_study_time.seconds + EXCLUDED.seconds, 21600), updated_at = now();
END; $function$;

CREATE OR REPLACE FUNCTION public.is_listed_tutor(_teacher_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT coalesce((SELECT tp.is_listed FROM public.tutor_profiles tp WHERE tp.teacher_id = _teacher_id), true) $$;

DROP POLICY IF EXISTS "Signed-in users can view tutor slots" ON public.tutor_slots;
CREATE POLICY "View own, booked, staff or upcoming listed slots" ON public.tutor_slots
FOR SELECT TO authenticated USING (
  teacher_id = auth.uid()
  OR public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'secretary')
  OR EXISTS (SELECT 1 FROM public.lesson_bookings b WHERE b.slot_id = tutor_slots.id AND b.student_id = auth.uid())
  OR (start_at >= now() AND public.is_listed_tutor(teacher_id))
);

DROP POLICY IF EXISTS "Anyone can view gallery photos" ON public.gallery_photos;
CREATE OR REPLACE FUNCTION public.get_gallery_photos(_limit integer DEFAULT 24)
 RETURNS TABLE(id uuid, image_url text, caption text, caption_ar text, sort_order integer, created_at timestamptz)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT g.id, g.image_url, g.caption, g.caption_ar, g.sort_order, g.created_at
  FROM public.gallery_photos g
  ORDER BY g.sort_order ASC, g.created_at DESC
  LIMIT LEAST(GREATEST(coalesce(_limit, 24), 1), 100)
$$;
GRANT EXECUTE ON FUNCTION public.get_gallery_photos(integer) TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view gallery files" ON storage.objects;
CREATE POLICY "Staff read gallery files" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'gallery' AND (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'secretary')));