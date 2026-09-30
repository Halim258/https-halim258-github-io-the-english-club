import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

const cache = new Map<string, boolean>();

export function useMembership() {
  const { user, role, loading: authLoading } = useAuth();
  const [isMember, setIsMember] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    if (authLoading) return;
    if (!user) { setIsMember(false); setLoading(false); return; }
    // Staff bypass
    if (role === "admin" || role === "secretary" || role === "teacher") {
      setIsMember(true); setLoading(false); return;
    }
    const cached = cache.get(user.id);
    if (cached !== undefined) { setIsMember(cached); setLoading(false); return; }

    const fallback = setTimeout(() => {
      if (!cancelled) setLoading(false);
    }, 8000);
    Promise.resolve(supabase.rpc("is_current_user_member"))
      .then(({ data, error }) => {
        if (cancelled || error) return;
        const ok = data === true;
        // Only cache approvals, so a newly accepted student gets in without reloading.
        if (ok) cache.set(user.id, ok);
        setIsMember(ok);
      })
      .catch(() => {})
      .finally(() => { clearTimeout(fallback); if (!cancelled) setLoading(false); });

    return () => { cancelled = true; clearTimeout(fallback); };
  }, [user, role, authLoading]);

  return { isMember: isMember ?? false, loading: loading || authLoading };
}