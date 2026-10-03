CREATE OR REPLACE FUNCTION public.book_tutor_package(_teacher_id uuid, _mode text, _payment_method text, _payment_ref text, _note text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_id uuid; v_msg text;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Please sign in'; END IF;
  IF _mode NOT IN ('online','club') OR _payment_method NOT IN ('instapay','orange_cash','vodafone_cash') THEN RAISE EXCEPTION 'Invalid choice'; END IF;
  IF length(trim(coalesce(_payment_ref,''))) < 3 OR length(_payment_ref) > 100 THEN RAISE EXCEPTION 'Enter the payment reference'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _teacher_id AND role = 'teacher')
     AND NOT EXISTS (SELECT 1 FROM public.tutor_profiles WHERE teacher_id = _teacher_id AND standalone AND is_listed) THEN
    RAISE EXCEPTION 'Tutor not found'; END IF;
  INSERT INTO public.tutor_packages(student_id, teacher_id, mode, payment_method, payment_ref, note)
  VALUES (auth.uid(), _teacher_id, _mode, _payment_method, trim(_payment_ref), left(_note, 500)) RETURNING id INTO v_id;
  v_msg := coalesce((SELECT nullif(trim(full_name),'') FROM public.profiles WHERE id = auth.uid()), 'A student')
    || ' paid 2,000 EGP by ' || CASE _payment_method WHEN 'instapay' THEN 'InstaPay' WHEN 'orange_cash' THEN 'Orange Cash' ELSE 'Vodafone Cash' END
    || ' — reference ' || trim(_payment_ref) || '. Check it and confirm.';
  IF EXISTS (SELECT 1 FROM public.profiles WHERE id = _teacher_id) THEN
    INSERT INTO public.notifications(user_id, title, message, type, link)
    VALUES (_teacher_id, 'New 8-class package', v_msg, 'booking', '/book-tutor');
  END IF;
  PERFORM public.notify_admins('New tutor package payment', v_msg, 'booking', '/admin?tab=tutor-payments');
  RETURN v_id;
END $$;