CREATE TABLE public.course_study_time (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  level_id text NOT NULL,
  study_date date NOT NULL,
  seconds integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, level_id, study_date)
);
GRANT SELECT ON public.course_study_time TO authenticated;
GRANT ALL ON public.course_study_time TO service_role;
ALTER TABLE public.course_study_time ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own or staff can view course study time" ON public.course_study_time FOR SELECT TO authenticated
USING (user_id = auth.uid() OR public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'secretary') OR public.has_role(auth.uid(),'teacher'));

CREATE OR REPLACE FUNCTION public.log_course_seconds(_level_id text, _seconds integer)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_user uuid := auth.uid(); v_today date := (now() AT TIME ZONE 'utc')::date;
BEGIN
  IF v_user IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF _seconds IS NULL OR _seconds <= 0 OR _seconds > 600 THEN RAISE EXCEPTION 'Invalid duration'; END IF;
  IF _level_id IS NULL OR length(_level_id) = 0 OR length(_level_id) > 60 THEN RAISE EXCEPTION 'Invalid course'; END IF;
  INSERT INTO public.course_study_time (user_id, level_id, study_date, seconds)
  VALUES (v_user, _level_id, v_today, _seconds)
  ON CONFLICT (user_id, level_id, study_date) DO UPDATE
    SET seconds = LEAST(public.course_study_time.seconds + EXCLUDED.seconds, 86400), updated_at = now();
END; $$;
REVOKE ALL ON FUNCTION public.log_course_seconds(text, integer) FROM anon, PUBLIC;
GRANT EXECUTE ON FUNCTION public.log_course_seconds(text, integer) TO authenticated;

CREATE OR REPLACE FUNCTION public.get_study_leaderboard(_days integer DEFAULT 30)
RETURNS TABLE(user_id uuid, full_name text, email text, total_seconds bigint, days_studied bigint, courses jsonb)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'secretary') OR public.has_role(auth.uid(),'teacher')) THEN
    RAISE EXCEPTION 'Not allowed';
  END IF;
  RETURN QUERY
  WITH since AS (SELECT CASE WHEN _days IS NULL OR _days <= 0 THEN date '1900-01-01' ELSE (now() AT TIME ZONE 'utc')::date - _days END AS d),
  tot AS (
    SELECT st.user_id, sum(st.seconds)::bigint s, count(*) FILTER (WHERE st.seconds > 0) dd
    FROM public.study_time st, since WHERE st.study_date > since.d GROUP BY st.user_id
  ),
  crs AS (
    SELECT c.user_id, jsonb_agg(jsonb_build_object('level_id', c.level_id, 'seconds', c.s) ORDER BY c.s DESC) j
    FROM (SELECT ct.user_id, ct.level_id, sum(ct.seconds)::bigint s FROM public.course_study_time ct, since
          WHERE ct.study_date > since.d GROUP BY ct.user_id, ct.level_id) c GROUP BY c.user_id
  )
  SELECT t.user_id, p.full_name, u.email::text, t.s, t.dd, COALESCE(crs.j, '[]'::jsonb)
  FROM tot t LEFT JOIN crs ON crs.user_id = t.user_id
  LEFT JOIN public.profiles p ON p.id = t.user_id
  LEFT JOIN auth.users u ON u.id = t.user_id
  WHERE t.s > 0
  ORDER BY t.s DESC LIMIT 200;
END; $$;
REVOKE ALL ON FUNCTION public.get_study_leaderboard(integer) FROM anon, PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_study_leaderboard(integer) TO authenticated;