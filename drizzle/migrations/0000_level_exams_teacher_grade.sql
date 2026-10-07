ALTER TABLE public.level_assessment_results ADD COLUMN IF NOT EXISTS teacher_score integer;

CREATE OR REPLACE FUNCTION public.submit_level_assessment(_level_id text, _score integer, _total_questions integer, _answers jsonb)
 RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE v_id uuid;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF _level_id IS NULL OR length(trim(_level_id)) = 0 OR length(_level_id) > 80 THEN RAISE EXCEPTION 'Invalid level'; END IF;
  IF _total_questions IS NULL OR _total_questions < 1 OR _total_questions > 100 THEN RAISE EXCEPTION 'Invalid question count'; END IF;
  IF _score IS NULL OR _score < 0 OR _score > _total_questions THEN RAISE EXCEPTION 'Invalid score'; END IF;
  INSERT INTO public.level_assessment_results (user_id, level_id, score, total_questions, passed, answers, teacher_reviewed, teacher_note, teacher_id, teacher_score, completed_at, updated_at)
  VALUES (auth.uid(), lower(trim(_level_id)), _score, _total_questions, _score >= ceil(_total_questions * 0.6), coalesce(_answers, '{}'::jsonb), false, NULL, NULL, NULL, now(), now())
  ON CONFLICT (user_id, level_id) DO UPDATE SET
    score = EXCLUDED.score, total_questions = EXCLUDED.total_questions, passed = EXCLUDED.passed,
    answers = EXCLUDED.answers, teacher_reviewed = false, teacher_note = NULL, teacher_id = NULL,
    teacher_score = NULL, completed_at = now(), updated_at = now()
  WHERE NOT (public.level_assessment_results.passed AND public.level_assessment_results.teacher_score IS NOT NULL AND public.level_assessment_results.teacher_score >= 60)
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$function$;

CREATE OR REPLACE FUNCTION public.grade_final_exam(_result_id uuid, _teacher_score integer, _note text DEFAULT NULL)
 RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE v_user uuid; v_level text; v_passed boolean;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF NOT (public.has_role(auth.uid(), 'admin'::app_role) OR public.has_role(auth.uid(), 'teacher'::app_role)) THEN
    RAISE EXCEPTION 'Not authorized'; END IF;
  IF _teacher_score IS NULL OR _teacher_score < 0 OR _teacher_score > 100 THEN RAISE EXCEPTION 'Grade must be 0-100'; END IF;
  SELECT user_id, level_id, passed INTO v_user, v_level, v_passed FROM public.level_assessment_results WHERE id = _result_id;
  IF v_user IS NULL THEN RAISE EXCEPTION 'Exam not found'; END IF;
  IF NOT v_passed THEN RAISE EXCEPTION 'The student must pass the website part first'; END IF;
  UPDATE public.level_assessment_results
  SET teacher_score = _teacher_score, teacher_reviewed = true,
      teacher_note = nullif(trim(coalesce(_note, '')), ''), teacher_id = auth.uid(), updated_at = now()
  WHERE id = _result_id;
  INSERT INTO public.notifications (user_id, title, message, type, link)
  VALUES (v_user,
    CASE WHEN _teacher_score >= 60 THEN 'You passed your final exam!' ELSE 'Final exam graded' END,
    CASE WHEN _teacher_score >= 60 THEN 'Your teacher gave you ' || _teacher_score || '%. Your certificate is ready to download.'
         ELSE 'Your teacher gave you ' || _teacher_score || '%. You need 60% to pass — talk to your teacher about a retake.' END,
    'achievement', '/courses/' || regexp_replace(v_level, '-final$', ''));
  RETURN true;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.grade_final_exam(uuid, integer, text) FROM anon, public;
GRANT EXECUTE ON FUNCTION public.grade_final_exam(uuid, integer, text) TO authenticated;

DROP FUNCTION IF EXISTS public.get_teacher_level_assessments();
CREATE FUNCTION public.get_teacher_level_assessments()
 RETURNS TABLE(id uuid, user_id uuid, student_name text, level_id text, score integer, total_questions integer, passed boolean, teacher_reviewed boolean, teacher_note text, teacher_score integer, completed_at timestamp with time zone)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT r.id, r.user_id, coalesce(p.full_name, 'Student'), r.level_id,
    r.score, r.total_questions, r.passed, r.teacher_reviewed, r.teacher_note, r.teacher_score, r.completed_at
  FROM public.level_assessment_results r
  LEFT JOIN public.profiles p ON p.id = r.user_id
  WHERE public.has_role(auth.uid(), 'admin'::app_role)
     OR public.has_role(auth.uid(), 'teacher'::app_role)
  ORDER BY r.completed_at DESC;
$function$;
REVOKE EXECUTE ON FUNCTION public.get_teacher_level_assessments() FROM anon, public;
GRANT EXECUTE ON FUNCTION public.get_teacher_level_assessments() TO authenticated;