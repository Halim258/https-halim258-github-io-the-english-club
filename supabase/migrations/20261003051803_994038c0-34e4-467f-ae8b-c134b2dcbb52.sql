ALTER TABLE public.tutor_profiles
  ADD COLUMN IF NOT EXISTS video_url text CHECK (video_url IS NULL OR length(video_url) <= 300),
  ADD COLUMN IF NOT EXISTS headline text CHECK (headline IS NULL OR length(headline) <= 120),
  ADD COLUMN IF NOT EXISTS languages text CHECK (languages IS NULL OR length(languages) <= 150);

CREATE TABLE public.tutor_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL,
  teacher_id uuid NOT NULL,
  classes_total integer NOT NULL DEFAULT 8,
  classes_used integer NOT NULL DEFAULT 0,
  price numeric NOT NULL DEFAULT 2000,
  mode text NOT NULL DEFAULT 'online' CHECK (mode IN ('online','club')),
  payment_method text NOT NULL CHECK (payment_method IN ('instapay','vodafone_cash')),
  payment_ref text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','cancelled')),
  note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.tutor_packages TO authenticated;
GRANT ALL ON public.tutor_packages TO service_role;
ALTER TABLE public.tutor_packages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "See own or managed packages" ON public.tutor_packages FOR SELECT TO authenticated
  USING (student_id = auth.uid() OR teacher_id = auth.uid() OR public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'secretary'));
CREATE POLICY "Tutor or staff update packages" ON public.tutor_packages FOR UPDATE TO authenticated
  USING (teacher_id = auth.uid() OR public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'secretary'))
  WITH CHECK (teacher_id = auth.uid() OR public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'secretary'));

CREATE OR REPLACE FUNCTION public.tutor_packages_guard() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF current_user = 'authenticated' THEN
    NEW.student_id := OLD.student_id; NEW.teacher_id := OLD.teacher_id; NEW.classes_total := OLD.classes_total;
    NEW.classes_used := OLD.classes_used; NEW.price := OLD.price; NEW.payment_ref := OLD.payment_ref; NEW.payment_method := OLD.payment_method;
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END $$;
CREATE TRIGGER tutor_packages_guard BEFORE UPDATE ON public.tutor_packages FOR EACH ROW EXECUTE FUNCTION public.tutor_packages_guard();

ALTER TABLE public.lesson_bookings ADD COLUMN IF NOT EXISTS package_id uuid REFERENCES public.tutor_packages(id) ON DELETE SET NULL;

CREATE OR REPLACE FUNCTION public.book_tutor_package(_teacher_id uuid, _mode text, _payment_method text, _payment_ref text, _note text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_id uuid;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Please sign in'; END IF;
  IF _mode NOT IN ('online','club') OR _payment_method NOT IN ('instapay','vodafone_cash') THEN RAISE EXCEPTION 'Invalid choice'; END IF;
  IF length(trim(coalesce(_payment_ref,''))) < 3 OR length(_payment_ref) > 100 THEN RAISE EXCEPTION 'Enter the payment reference'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _teacher_id AND role = 'teacher') THEN RAISE EXCEPTION 'Tutor not found'; END IF;
  INSERT INTO public.tutor_packages(student_id, teacher_id, mode, payment_method, payment_ref, note)
  VALUES (auth.uid(), _teacher_id, _mode, _payment_method, trim(_payment_ref), left(_note, 500)) RETURNING id INTO v_id;
  INSERT INTO public.notifications(user_id, title, message, type, link)
  VALUES (_teacher_id, 'New 8-class package', 'A student paid for an 8-class package. Check the payment and confirm.', 'booking', '/book-tutor');
  RETURN v_id;
END $$;
REVOKE EXECUTE ON FUNCTION public.book_tutor_package(uuid,text,text,text,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.book_tutor_package(uuid,text,text,text,text) TO authenticated;

CREATE OR REPLACE FUNCTION public.book_tutor_slot(_slot_id uuid, _mode text, _payment_method text, _payment_ref text, _note text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_slot public.tutor_slots; v_pkg public.tutor_packages; v_id uuid;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Please sign in'; END IF;
  IF _mode NOT IN ('online','club') THEN RAISE EXCEPTION 'Invalid choice'; END IF;
  SELECT * INTO v_slot FROM public.tutor_slots WHERE id = _slot_id FOR UPDATE;
  IF NOT FOUND OR v_slot.start_at < now() THEN RAISE EXCEPTION 'This time is no longer available'; END IF;
  SELECT * INTO v_pkg FROM public.tutor_packages
   WHERE student_id = auth.uid() AND teacher_id = v_slot.teacher_id AND status = 'confirmed' AND classes_used < classes_total
   ORDER BY created_at LIMIT 1 FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'You need a confirmed 8-class package with this tutor first'; END IF;
  DELETE FROM public.lesson_bookings WHERE slot_id = _slot_id AND status = 'cancelled';
  IF EXISTS (SELECT 1 FROM public.lesson_bookings WHERE slot_id = _slot_id) THEN RAISE EXCEPTION 'This time was just booked'; END IF;
  INSERT INTO public.lesson_bookings(slot_id, student_id, teacher_id, mode, payment_method, payment_ref, note, package_id, status)
  VALUES (_slot_id, auth.uid(), v_slot.teacher_id, _mode, v_pkg.payment_method, 'package', left(_note, 500), v_pkg.id, 'confirmed')
  RETURNING id INTO v_id;
  UPDATE public.tutor_packages SET classes_used = classes_used + 1 WHERE id = v_pkg.id;
  INSERT INTO public.notifications(user_id, title, message, type, link)
  VALUES (v_slot.teacher_id, 'New class booked', 'A student booked a class from their package.', 'booking', '/book-tutor');
  RETURN v_id;
END $$;

CREATE OR REPLACE FUNCTION public.refund_package_class() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NEW.package_id IS NOT NULL AND NEW.status = 'cancelled' AND OLD.status <> 'cancelled' THEN
    UPDATE public.tutor_packages SET classes_used = greatest(classes_used - 1, 0) WHERE id = NEW.package_id;
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.refund_package_class() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER lesson_bookings_refund AFTER UPDATE ON public.lesson_bookings FOR EACH ROW EXECUTE FUNCTION public.refund_package_class();

DROP FUNCTION IF EXISTS public.get_tutors();
CREATE FUNCTION public.get_tutors()
RETURNS TABLE(id uuid, full_name text, avatar_url text, bio text, specialties text, avg_rating numeric, review_count integer,
  video_url text, headline text, languages text, student_count integer, lesson_count integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.id, p.full_name, coalesce(tp.photo_url, p.avatar_url), tp.bio, tp.specialties,
    (SELECT round(avg(r.rating)::numeric, 1) FROM public.tutor_reviews r WHERE r.teacher_id = p.id),
    (SELECT count(*)::int FROM public.tutor_reviews r WHERE r.teacher_id = p.id),
    tp.video_url, tp.headline, tp.languages,
    (SELECT count(DISTINCT b.student_id)::int FROM public.lesson_bookings b WHERE b.teacher_id = p.id AND b.status = 'confirmed'),
    (SELECT count(*)::int FROM public.lesson_bookings b WHERE b.teacher_id = p.id AND b.status = 'confirmed')
  FROM public.profiles p
  LEFT JOIN public.tutor_profiles tp ON tp.teacher_id = p.id
  WHERE EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = p.id AND r.role = 'teacher')
    AND coalesce(tp.is_listed, true)
$$;
GRANT EXECUTE ON FUNCTION public.get_tutors() TO anon, authenticated;