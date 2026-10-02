DROP POLICY IF EXISTS "Anyone can view active menu items" ON public.menu_items;
CREATE POLICY "Anyone can view active menu items" ON public.menu_items FOR SELECT TO anon, authenticated USING (active);
CREATE POLICY "Admins view all menu items" ON public.menu_items FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE OR REPLACE FUNCTION public.student_covers_month(_student_id uuid, _month date)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.school_receipts r
    WHERE r.student_record_id = _student_id
      AND r.status IS DISTINCT FROM 'faulty'
      AND coalesce(r.item_key,'') NOT IN ('space','remaining','exam','certificate')
      AND r.period_month IS NOT NULL
      AND r.period_month <= date_trunc('month', _month)::date
      AND (r.period_month + make_interval(months => greatest(r.months_covered,1)))::date > date_trunc('month', _month)::date
  );
$function$;