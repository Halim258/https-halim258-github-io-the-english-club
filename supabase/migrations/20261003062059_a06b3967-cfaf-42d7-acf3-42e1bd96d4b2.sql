DROP FUNCTION IF EXISTS public.get_recent_signups(integer);
CREATE FUNCTION public.get_recent_signups(_limit integer DEFAULT 100)
RETURNS TABLE(id uuid, full_name text, email text, avatar_url text, created_at timestamptz, is_student boolean, role app_role, has_access boolean, block_reason text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $function$
  WITH base AS (
    SELECT p.id, p.full_name, u.email::text AS email, p.avatar_url, p.created_at,
      (SELECT ur.role FROM public.user_roles ur WHERE ur.user_id = p.id
        ORDER BY CASE ur.role WHEN 'admin' THEN 1 WHEN 'secretary' THEN 2 WHEN 'teacher' THEN 3 ELSE 4 END LIMIT 1) AS role,
      (SELECT s FROM public.school_students s
        WHERE s.user_id = p.id OR (s.email IS NOT NULL AND u.email IS NOT NULL AND lower(s.email) = lower(u.email::text))
        ORDER BY (s.status IS DISTINCT FROM 'revoked') DESC, s.access_expires_at DESC NULLS LAST LIMIT 1) AS st
    FROM public.profiles p JOIN auth.users u ON u.id = p.id
    WHERE public.has_role(auth.uid(), 'admin'::app_role) OR public.has_role(auth.uid(), 'secretary'::app_role)
  ), calc AS (
    SELECT b.*, (b.st).id IS NOT NULL AS is_student,
      CASE WHEN b.role IN ('admin','secretary','teacher') THEN true
           WHEN (b.st).id IS NULL THEN false
           ELSE EXISTS (SELECT 1 FROM public.school_students s
             WHERE (s.user_id = b.id OR (s.email IS NOT NULL AND lower(s.email) = lower(coalesce(b.email,''))))
               AND s.status IS DISTINCT FROM 'revoked'
               AND ((s.access_expires_at IS NOT NULL AND s.access_expires_at > now()) OR public.student_covers_month(s.id, current_date)))
      END AS has_access
    FROM base b
  )
  SELECT id, full_name, email, avatar_url, created_at, is_student, role, has_access,
    CASE WHEN has_access THEN NULL
         WHEN NOT is_student THEN 'not_student'
         WHEN (st).status = 'revoked' THEN 'revoked'
         ELSE 'unpaid' END AS block_reason
  FROM calc ORDER BY created_at DESC
  LIMIT LEAST(GREATEST(coalesce(_limit, 100), 1), 500);
$function$;
REVOKE EXECUTE ON FUNCTION public.get_recent_signups(integer) FROM anon, public;
GRANT EXECUTE ON FUNCTION public.get_recent_signups(integer) TO authenticated;