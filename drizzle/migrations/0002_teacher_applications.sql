CREATE TABLE public.teacher_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 5 AND 255),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 20),
  subjects text NOT NULL CHECK (char_length(subjects) BETWEEN 2 AND 300),
  experience_years integer NOT NULL DEFAULT 0 CHECK (experience_years BETWEEN 0 AND 60),
  qualifications text CHECK (char_length(qualifications) <= 1000),
  availability text CHECK (char_length(availability) <= 300),
  teaching_mode text NOT NULL DEFAULT 'both' CHECK (teaching_mode IN ('in_person','online','both')),
  about text CHECK (char_length(about) <= 2000),
  cv_link text CHECK (char_length(cv_link) <= 500),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','accepted','rejected')),
  admin_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.teacher_applications TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.teacher_applications TO authenticated;
GRANT ALL ON public.teacher_applications TO service_role;
ALTER TABLE public.teacher_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can apply" ON public.teacher_applications FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'new' AND admin_note IS NULL AND (user_id IS NULL OR user_id = auth.uid()));
CREATE POLICY "Staff view applications" ON public.teacher_applications FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'secretary'));
CREATE POLICY "Staff update applications" ON public.teacher_applications FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'secretary'))
  WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'secretary'));
CREATE POLICY "Admins delete applications" ON public.teacher_applications FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(),'admin'));

CREATE OR REPLACE FUNCTION public.notify_teacher_application()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.notifications (user_id, title, message, type, link)
  SELECT ur.user_id, 'New teacher application', NEW.full_name || ' applied to teach (' || NEW.subjects || ')', 'info', '/admin?tab=teacher-applications'
  FROM public.user_roles ur WHERE ur.role IN ('admin','secretary');
  RETURN NEW;
END $$;
CREATE TRIGGER trg_notify_teacher_application AFTER INSERT ON public.teacher_applications
  FOR EACH ROW EXECUTE FUNCTION public.notify_teacher_application();