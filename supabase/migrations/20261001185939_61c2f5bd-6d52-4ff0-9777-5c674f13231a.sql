DROP FUNCTION public.get_schedule_groups();

CREATE TABLE public.schedule_group_feed (
  group_id uuid PRIMARY KEY,
  name text,
  level text,
  days text NOT NULL,
  start_time text NOT NULL,
  end_time text,
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT ON public.schedule_group_feed TO anon, authenticated;
GRANT ALL ON public.schedule_group_feed TO service_role;

ALTER TABLE public.schedule_group_feed ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view the group schedule feed"
ON public.schedule_group_feed
FOR SELECT
TO anon, authenticated
USING (true);

CREATE OR REPLACE FUNCTION public.sync_schedule_group_feed()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    DELETE FROM public.schedule_group_feed WHERE group_id = OLD.id;
    RETURN OLD;
  END IF;

  IF NEW.days IS NULL OR btrim(NEW.days) = '' OR NEW.start_time IS NULL OR btrim(NEW.start_time) = '' THEN
    DELETE FROM public.schedule_group_feed WHERE group_id = NEW.id;
  ELSE
    INSERT INTO public.schedule_group_feed (group_id, name, level, days, start_time, end_time, updated_at)
    VALUES (NEW.id, NEW.name, NEW.level, NEW.days, NEW.start_time, NEW.end_time, now())
    ON CONFLICT (group_id) DO UPDATE SET
      name = EXCLUDED.name,
      level = EXCLUDED.level,
      days = EXCLUDED.days,
      start_time = EXCLUDED.start_time,
      end_time = EXCLUDED.end_time,
      updated_at = now();
  END IF;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.sync_schedule_group_feed() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.sync_schedule_group_feed() TO service_role;

CREATE TRIGGER sync_schedule_group_feed_after_change
AFTER INSERT OR UPDATE OF name, level, days, start_time, end_time OR DELETE
ON public.school_groups
FOR EACH ROW
EXECUTE FUNCTION public.sync_schedule_group_feed();

INSERT INTO public.schedule_group_feed (group_id, name, level, days, start_time, end_time)
SELECT id, name, level, days, start_time, end_time
FROM public.school_groups
WHERE days IS NOT NULL
  AND btrim(days) <> ''
  AND start_time IS NOT NULL
  AND btrim(start_time) <> ''
ON CONFLICT (group_id) DO UPDATE SET
  name = EXCLUDED.name,
  level = EXCLUDED.level,
  days = EXCLUDED.days,
  start_time = EXCLUDED.start_time,
  end_time = EXCLUDED.end_time,
  updated_at = now();