CREATE TABLE public.club_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en text NOT NULL,
  title_ar text NOT NULL,
  description_en text,
  description_ar text,
  event_date date NOT NULL,
  start_time time without time zone,
  end_time time without time zone,
  published boolean NOT NULL DEFAULT true,
  created_by uuid DEFAULT auth.uid(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT ON public.club_events TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.club_events TO authenticated;
GRANT ALL ON public.club_events TO service_role;

ALTER TABLE public.club_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published club events"
ON public.club_events
FOR SELECT
TO anon, authenticated
USING (published = true OR public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'secretary'));

CREATE POLICY "Staff can create club events"
ON public.club_events
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'secretary'));

CREATE POLICY "Staff can update club events"
ON public.club_events
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'secretary'))
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'secretary'));

CREATE POLICY "Staff can delete club events"
ON public.club_events
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'secretary'));

CREATE OR REPLACE FUNCTION public.touch_club_events_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER touch_club_events_updated_at
BEFORE UPDATE ON public.club_events
FOR EACH ROW
EXECUTE FUNCTION public.touch_club_events_updated_at();

CREATE OR REPLACE FUNCTION public.get_schedule_groups()
RETURNS TABLE (
  id uuid,
  name text,
  level text,
  days text,
  start_time text,
  end_time text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    g.id,
    g.name,
    g.level,
    g.days,
    g.start_time,
    g.end_time
  FROM public.school_groups g
  WHERE g.days IS NOT NULL
    AND btrim(g.days) <> ''
    AND g.start_time IS NOT NULL
  ORDER BY g.legacy_id NULLS LAST, g.created_at;
$$;

REVOKE ALL ON FUNCTION public.get_schedule_groups() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_schedule_groups() TO anon, authenticated, service_role;

CREATE INDEX club_events_event_date_idx ON public.club_events (event_date);