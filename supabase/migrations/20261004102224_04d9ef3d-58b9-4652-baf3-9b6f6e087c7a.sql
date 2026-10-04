CREATE OR REPLACE FUNCTION public.credit_study_time(_user uuid, _course text, _day date, _seconds int, _course_cap int DEFAULT 86400)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_cur int; v_add int;
BEGIN
  SELECT seconds INTO v_cur FROM public.course_study_time WHERE user_id=_user AND level_id=_course AND study_date=_day;
  v_add := LEAST(_seconds, GREATEST(_course_cap - COALESCE(v_cur,0), 0));
  IF v_add <= 0 THEN RETURN; END IF;
  INSERT INTO public.course_study_time(user_id, level_id, study_date, seconds) VALUES (_user,_course,_day,v_add)
  ON CONFLICT (user_id, level_id, study_date) DO UPDATE SET seconds = LEAST(public.course_study_time.seconds + EXCLUDED.seconds, 86400), updated_at = now();
  INSERT INTO public.study_time(user_id, study_date, seconds) VALUES (_user,_day,v_add)
  ON CONFLICT (user_id, study_date) DO UPDATE SET seconds = LEAST(public.study_time.seconds + EXCLUDED.seconds, 86400), updated_at = now();
END $$;
REVOKE EXECUTE ON FUNCTION public.credit_study_time(uuid,text,date,int,int) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.study_time_on_attended()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NEW.status = 'attended' AND OLD.status IS DISTINCT FROM 'attended' THEN
    PERFORM public.credit_study_time(NEW.student_id, 'tutor-classes', (COALESCE(NEW.attended_at, now()) AT TIME ZONE 'utc')::date, 3600);
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS trg_study_time_on_attended ON public.lesson_bookings;
CREATE TRIGGER trg_study_time_on_attended AFTER UPDATE OF status ON public.lesson_bookings
FOR EACH ROW EXECUTE FUNCTION public.study_time_on_attended();

CREATE OR REPLACE FUNCTION public.study_time_on_tutor_message()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.has_role(NEW.sender_id, 'teacher') AND EXISTS (
    SELECT 1 FROM public.conversation_members cm
    WHERE cm.conversation_id = NEW.conversation_id AND cm.user_id <> NEW.sender_id
      AND public.has_role(cm.user_id, 'teacher')) THEN
    PERFORM public.credit_study_time(NEW.sender_id, 'tutor-chat', (now() AT TIME ZONE 'utc')::date, 120, 1800);
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS trg_study_time_on_tutor_message ON public.messages;
CREATE TRIGGER trg_study_time_on_tutor_message AFTER INSERT ON public.messages
FOR EACH ROW EXECUTE FUNCTION public.study_time_on_tutor_message();

REVOKE EXECUTE ON FUNCTION public.study_time_on_attended() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.study_time_on_tutor_message() FROM PUBLIC, anon, authenticated;