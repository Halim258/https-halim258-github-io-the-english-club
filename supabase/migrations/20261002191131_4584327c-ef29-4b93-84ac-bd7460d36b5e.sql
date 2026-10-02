CREATE TABLE public.tutor_slots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id uuid NOT NULL DEFAULT auth.uid(),
  start_at timestamptz NOT NULL,
  price numeric NOT NULL DEFAULT 300,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (teacher_id, start_at)
);
GRANT SELECT ON public.tutor_slots TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.tutor_slots TO authenticated;
GRANT ALL ON public.tutor_slots TO service_role;
ALTER TABLE public.tutor_slots ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view tutor slots" ON public.tutor_slots FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Teachers add own slots" ON public.tutor_slots FOR INSERT TO authenticated
  WITH CHECK (teacher_id = auth.uid() AND (public.has_role(auth.uid(),'teacher') OR public.has_role(auth.uid(),'admin')));
CREATE POLICY "Teachers or admins edit slots" ON public.tutor_slots FOR UPDATE TO authenticated
  USING (teacher_id = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "Teachers or admins delete slots" ON public.tutor_slots FOR DELETE TO authenticated
  USING (teacher_id = auth.uid() OR public.has_role(auth.uid(),'admin'));

CREATE TABLE public.lesson_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slot_id uuid NOT NULL UNIQUE REFERENCES public.tutor_slots(id) ON DELETE CASCADE,
  student_id uuid NOT NULL,
  teacher_id uuid NOT NULL,
  mode text NOT NULL CHECK (mode IN ('online','club')),
  payment_method text NOT NULL CHECK (payment_method IN ('instapay','vodafone_cash')),
  payment_ref text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','cancelled')),
  meeting_link text,
  note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.lesson_bookings TO authenticated;
GRANT ALL ON public.lesson_bookings TO service_role;
ALTER TABLE public.lesson_bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "See own bookings" ON public.lesson_bookings FOR SELECT TO authenticated
  USING (student_id = auth.uid() OR teacher_id = auth.uid() OR public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'secretary'));
CREATE POLICY "Teacher or staff update bookings" ON public.lesson_bookings FOR UPDATE TO authenticated
  USING (teacher_id = auth.uid() OR public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'secretary'));

CREATE OR REPLACE FUNCTION public.booked_slot_ids()
RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT slot_id FROM public.lesson_bookings WHERE status <> 'cancelled'
$$;
GRANT EXECUTE ON FUNCTION public.booked_slot_ids() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.book_tutor_slot(_slot_id uuid, _mode text, _payment_method text, _payment_ref text, _note text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_slot public.tutor_slots; v_id uuid;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Please sign in'; END IF;
  IF _mode NOT IN ('online','club') OR _payment_method NOT IN ('instapay','vodafone_cash') THEN RAISE EXCEPTION 'Invalid choice'; END IF;
  IF length(trim(coalesce(_payment_ref,''))) < 3 OR length(_payment_ref) > 100 THEN RAISE EXCEPTION 'Enter the payment reference'; END IF;
  SELECT * INTO v_slot FROM public.tutor_slots WHERE id = _slot_id FOR UPDATE;
  IF NOT FOUND OR v_slot.start_at < now() THEN RAISE EXCEPTION 'This time is no longer available'; END IF;
  DELETE FROM public.lesson_bookings WHERE slot_id = _slot_id AND status = 'cancelled';
  IF EXISTS (SELECT 1 FROM public.lesson_bookings WHERE slot_id = _slot_id) THEN RAISE EXCEPTION 'This time was just booked'; END IF;
  INSERT INTO public.lesson_bookings(slot_id, student_id, teacher_id, mode, payment_method, payment_ref, note)
  VALUES (_slot_id, auth.uid(), v_slot.teacher_id, _mode, _payment_method, trim(_payment_ref), left(_note, 500))
  RETURNING id INTO v_id;
  INSERT INTO public.notifications(user_id, title, message, type, link)
  VALUES (v_slot.teacher_id, 'New lesson booking', 'A student booked a lesson. Check the payment and confirm.', 'booking', '/book-tutor');
  RETURN v_id;
END $$;
REVOKE EXECUTE ON FUNCTION public.book_tutor_slot(uuid,text,text,text,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.book_tutor_slot(uuid,text,text,text,text) TO authenticated;

CREATE OR REPLACE FUNCTION public.get_tutors()
RETURNS TABLE(id uuid, full_name text, avatar_url text) LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.id, p.full_name, p.avatar_url FROM public.profiles p
  WHERE EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = p.id AND r.role = 'teacher')
$$;
GRANT EXECUTE ON FUNCTION public.get_tutors() TO anon, authenticated;