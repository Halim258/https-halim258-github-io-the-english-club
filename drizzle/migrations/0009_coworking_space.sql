CREATE TABLE public.cowork_settings (id int PRIMARY KEY DEFAULT 1 CHECK (id = 1), hourly_rate numeric NOT NULL DEFAULT 10 CHECK (hourly_rate >= 0), updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, INSERT, UPDATE ON public.cowork_settings TO authenticated;
GRANT ALL ON public.cowork_settings TO service_role;
ALTER TABLE public.cowork_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage cowork settings" ON public.cowork_settings FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
INSERT INTO public.cowork_settings (id, hourly_rate) VALUES (1, 10) ON CONFLICT DO NOTHING;

CREATE TABLE public.cowork_visitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
  phone text NOT NULL UNIQUE CHECK (phone ~ '^[0-9+]{6,20}$'),
  notes text CHECK (notes IS NULL OR length(notes) <= 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cowork_visitors TO authenticated;
GRANT ALL ON public.cowork_visitors TO service_role;
ALTER TABLE public.cowork_visitors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage cowork visitors" ON public.cowork_visitors FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE SEQUENCE public.cowork_receipt_seq START 1001;
CREATE TABLE public.cowork_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id uuid NOT NULL REFERENCES public.cowork_visitors(id) ON DELETE CASCADE,
  check_in timestamptz NOT NULL DEFAULT now(),
  check_out timestamptz,
  minutes integer,
  hourly_rate numeric NOT NULL,
  time_cost numeric,
  drinks_total numeric,
  total numeric,
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','unpaid','paid')),
  payment_method text CHECK (payment_method IN ('cash','card')),
  paid_at timestamptz,
  receipt_no integer,
  created_by uuid DEFAULT auth.uid(),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX cowork_one_open_per_visitor ON public.cowork_sessions(visitor_id) WHERE status = 'open';
CREATE INDEX cowork_sessions_checkin_idx ON public.cowork_sessions(check_in);
GRANT SELECT, DELETE ON public.cowork_sessions TO authenticated;
GRANT ALL ON public.cowork_sessions TO service_role;
ALTER TABLE public.cowork_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins view cowork sessions" ON public.cowork_sessions FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins delete cowork sessions" ON public.cowork_sessions FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

CREATE TABLE public.cowork_session_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES public.cowork_sessions(id) ON DELETE CASCADE,
  menu_item_id uuid REFERENCES public.menu_items(id) ON DELETE SET NULL,
  name text NOT NULL,
  unit_price numeric NOT NULL CHECK (unit_price >= 0),
  quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 100),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, DELETE ON public.cowork_session_items TO authenticated;
GRANT ALL ON public.cowork_session_items TO service_role;
ALTER TABLE public.cowork_session_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins view cowork items" ON public.cowork_session_items FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins delete open cowork items" ON public.cowork_session_items FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin') AND EXISTS (SELECT 1 FROM public.cowork_sessions s WHERE s.id = session_id AND s.status = 'open'));

CREATE OR REPLACE FUNCTION public.cowork_check_in(_visitor uuid) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r numeric; sid uuid;
BEGIN
  IF NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Not allowed'; END IF;
  SELECT hourly_rate INTO r FROM cowork_settings WHERE id = 1;
  INSERT INTO cowork_sessions (visitor_id, hourly_rate) VALUES (_visitor, coalesce(r,10)) RETURNING id INTO sid;
  RETURN sid;
END $$;

CREATE OR REPLACE FUNCTION public.cowork_add_item(_session uuid, _menu_item uuid, _qty int) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE m record;
BEGIN
  IF NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Not allowed'; END IF;
  IF NOT EXISTS (SELECT 1 FROM cowork_sessions WHERE id = _session AND status = 'open') THEN RAISE EXCEPTION 'Visit is closed'; END IF;
  SELECT id, name, price INTO m FROM menu_items WHERE id = _menu_item;
  IF m.id IS NULL THEN RAISE EXCEPTION 'Item not found'; END IF;
  INSERT INTO cowork_session_items (session_id, menu_item_id, name, unit_price, quantity) VALUES (_session, m.id, m.name, m.price, _qty);
END $$;

CREATE OR REPLACE FUNCTION public.cowork_checkout(_session uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE s record; mins int; tc numeric; dt numeric;
BEGIN
  IF NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Not allowed'; END IF;
  SELECT * INTO s FROM cowork_sessions WHERE id = _session AND status = 'open' FOR UPDATE;
  IF s.id IS NULL THEN RAISE EXCEPTION 'Visit is not open'; END IF;
  mins := greatest(0, floor(extract(epoch FROM now() - s.check_in) / 60))::int;
  tc := round(mins / 60.0 * s.hourly_rate, 2);
  SELECT coalesce(sum(unit_price * quantity), 0) INTO dt FROM cowork_session_items WHERE session_id = _session;
  UPDATE cowork_sessions SET check_out = now(), minutes = mins, time_cost = tc, drinks_total = dt, total = tc + dt, status = 'unpaid' WHERE id = _session;
END $$;

CREATE OR REPLACE FUNCTION public.cowork_mark_paid(_session uuid, _method text, _paid boolean DEFAULT true) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Not allowed'; END IF;
  IF _paid THEN
    IF _method NOT IN ('cash','card') THEN RAISE EXCEPTION 'Bad method'; END IF;
    UPDATE cowork_sessions SET status = 'paid', payment_method = _method, paid_at = now(), receipt_no = coalesce(receipt_no, nextval('cowork_receipt_seq')) WHERE id = _session AND status IN ('unpaid','paid');
  ELSE
    UPDATE cowork_sessions SET status = 'unpaid', payment_method = NULL, paid_at = NULL WHERE id = _session AND status = 'paid';
  END IF;
END $$;

REVOKE ALL ON FUNCTION public.cowork_check_in(uuid), public.cowork_add_item(uuid,uuid,int), public.cowork_checkout(uuid), public.cowork_mark_paid(uuid,text,boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.cowork_check_in(uuid), public.cowork_add_item(uuid,uuid,int), public.cowork_checkout(uuid), public.cowork_mark_paid(uuid,text,boolean) TO authenticated;