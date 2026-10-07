CREATE OR REPLACE FUNCTION public.get_teacher_students_progress()
 RETURNS TABLE(user_id uuid, student_name text, group_id uuid, group_level text, group_days text, status text, enrolled_at timestamp with time zone, lessons_completed integer, avg_accuracy integer, total_xp integer, current_streak integer, last_activity_date date, in_progress_count integer)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  WITH raw AS (
    SELECT ge.user_id, ge.student_name, ge.group_id, ge.status, ge.created_at FROM public.group_enrollments ge
    UNION ALL
    SELECT ss.user_id, ss.name, ss.school_group_id, 'approved', coalesce(ss.reservation_date, ss.created_at)
    FROM public.school_students ss WHERE ss.school_group_id IS NOT NULL AND ss.user_id IS NOT NULL
  ), mine AS (
    SELECT DISTINCT ON (r.user_id, r.group_id) r.user_id, r.student_name, r.group_id, r.status, r.created_at,
      coalesce(nullif(trim(coalesce(sg.name,'') || ' ' || coalesce(sg.level,'')),''), 'Group') AS level,
      concat_ws(' · ', sg.days, nullif(concat_ws('–', sg.start_time, sg.end_time),''), 'Teacher: ' || sg.teacher_name) AS days
    FROM raw r JOIN public.school_groups sg ON sg.id = r.group_id
    WHERE public.has_role(auth.uid(), 'admin'::app_role) OR public.is_group_teacher(r.group_id)
    ORDER BY r.user_id, r.group_id, r.created_at
  )
  SELECT m.user_id, m.student_name, m.group_id, m.level, m.days, m.status, m.created_at,
    COALESCE((SELECT count(*) FROM public.lesson_progress lp WHERE lp.user_id = m.user_id AND lp.completed), 0)::int,
    COALESCE((SELECT round(avg(lp.score))::int FROM public.lesson_progress lp WHERE lp.user_id = m.user_id AND lp.completed AND lp.score IS NOT NULL), 0)::int,
    COALESCE((SELECT ux.total_xp FROM public.user_xp ux WHERE ux.user_id = m.user_id), 0),
    COALESCE((SELECT ux.current_streak FROM public.user_xp ux WHERE ux.user_id = m.user_id), 0),
    (SELECT ux.last_activity_date FROM public.user_xp ux WHERE ux.user_id = m.user_id),
    COALESCE((SELECT count(*) FROM public.lesson_slide_progress sp WHERE sp.user_id = m.user_id AND sp.total > 0 AND sp.reached + 1 < sp.total
      AND NOT EXISTS (SELECT 1 FROM public.lesson_progress lp WHERE lp.user_id = m.user_id AND lp.completed AND lp.level_id || '-' || lp.lesson_number::text = sp.lesson_key)), 0)::int
  FROM mine m ORDER BY m.student_name;
$function$;