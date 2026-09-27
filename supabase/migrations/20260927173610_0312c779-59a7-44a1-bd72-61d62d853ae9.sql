DROP POLICY IF EXISTS "Anyone can view active menu items" ON public.menu_items;
DROP POLICY IF EXISTS "Staff manage menu" ON public.menu_items;

CREATE POLICY "Anyone can view active menu items"
ON public.menu_items
FOR SELECT
TO anon, authenticated
USING (active OR public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins manage menu"
ON public.menu_items
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));