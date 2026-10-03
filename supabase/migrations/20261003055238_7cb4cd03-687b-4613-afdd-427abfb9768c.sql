ALTER TABLE public.lesson_bookings DROP CONSTRAINT lesson_bookings_status_check;
ALTER TABLE public.lesson_bookings ADD CONSTRAINT lesson_bookings_status_check CHECK (status IN ('pending','confirmed','cancelled','attended'));
ALTER TABLE public.lesson_bookings ADD COLUMN IF NOT EXISTS attended_at timestamptz;

CREATE OR REPLACE FUNCTION public.mark_my_class(_booking_id uuid, _status text)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE b public.lesson_bookings; v_start timestamptz;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Please sign in'; END IF;
  IF _status NOT IN ('attended','cancelled') THEN RAISE EXCEPTION 'Invalid choice'; END IF;
  SELECT * INTO b FROM public.lesson_bookings WHERE id = _booking_id AND student_id = auth.uid() FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Class not found'; END IF;
  IF b.status NOT IN ('confirmed','pending') THEN RAISE EXCEPTION 'This class is already %', b.status; END IF;
  SELECT start_at INTO v_start FROM public.tutor_slots WHERE id = b.slot_id;
  IF _status = 'attended' AND v_start > now() THEN RAISE EXCEPTION 'You can mark it attended once the class has started'; END IF;
  IF _status = 'cancelled' AND v_start <= now() THEN RAISE EXCEPTION 'This class has already started'; END IF;
  UPDATE public.lesson_bookings SET status = _status, attended_at = CASE WHEN _status = 'attended' THEN now() END, updated_at = now() WHERE id = b.id;
  IF _status = 'cancelled' AND EXISTS (SELECT 1 FROM public.profiles WHERE id = b.teacher_id) THEN
    INSERT INTO public.notifications(user_id, title, message, type, link)
    VALUES (b.teacher_id, 'Class cancelled', 'A student cancelled a package class. The time is free again.', 'booking', '/book-tutor');
  END IF;
  RETURN _status;
END $$;
REVOKE EXECUTE ON FUNCTION public.mark_my_class(uuid,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.mark_my_class(uuid,text) TO authenticated;