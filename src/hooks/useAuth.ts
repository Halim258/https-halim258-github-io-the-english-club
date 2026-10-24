import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import { notifyAdmins } from "@/lib/notifications";
import { AUTH_REFRESH_EVENT } from "@/lib/native-auth";

type AppRole = "admin" | "student" | "teacher" | "secretary";

interface AuthState {
  user: User | null;
  role: AppRole | null;
  loading: boolean;
}

// One shared auth store for the whole app. Previously every component using
// useAuth called getSession() and subscribed separately; on devices with a
// skewed clock each call triggered its own token refresh, causing a refresh
// storm, rate limiting and the user being signed out.
let state: AuthState = { user: null, role: null, loading: true };
const listeners = new Set<(s: AuthState) => void>();
const roleCache = new Map<string, AppRole>();
let started = false;
let roleRequestFor: string | null = null;

function setState(patch: Partial<AuthState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l(state));
}

function fetchRole(userId: string) {
  const cached = roleCache.get(userId);
  if (cached) { setState({ role: cached, loading: false }); return; }
  if (roleRequestFor === userId) return;
  roleRequestFor = userId;
  const fallback = setTimeout(() => {
    if (state.user?.id === userId && state.loading) setState({ role: state.role ?? "student", loading: false });
  }, 8000);
  Promise.resolve(supabase.from("user_roles").select("role").eq("user_id", userId).maybeSingle())
    .then(({ data, error }) => {
      const r: AppRole = (data?.role as AppRole) || "student";
      if (!error) roleCache.set(userId, r);
      if (state.user?.id === userId) setState({ role: r });
    })
    .catch(() => { if (state.user?.id === userId) setState({ role: "student" }); })
    .finally(() => {
      clearTimeout(fallback);
      roleRequestFor = null;
      if (state.user?.id === userId) setState({ loading: false });
    });
}

function handleSession(u: User | null) {
  const sameUser = state.user?.id === u?.id;
  if (u) {
    setState({ user: u, ...(sameUser ? {} : { loading: !roleCache.has(u.id) }) });
    fetchRole(u.id);
  } else {
    roleCache.clear();
    setState({ user: null, role: null, loading: false });
  }
}

function start() {
  if (started) return;
  started = true;

  supabase.auth.getSession().then(({ data: { session } }) => handleSession(session?.user ?? null));

  supabase.auth.onAuthStateChange((event, session) => {
    // Defer to avoid calling Supabase inside the auth callback lock.
    setTimeout(() => handleSession(session?.user ?? null), 0);
    if (event === "SIGNED_IN" && session?.user) {
      const u = session.user;
      const key = `admin_notified_signin_${u.id}`;
      const last = Number(localStorage.getItem(key) || 0);
      if (Date.now() - last >= 12 * 60 * 60 * 1000) {
        localStorage.setItem(key, String(Date.now()));
        const name = (u.user_metadata?.full_name as string) || u.email || "A user";
        setTimeout(() => notifyAdmins({
          title: `${name} signed in 👤`,
          message: `${name} (${u.email ?? "no email"}) just signed in to the platform.`,
          type: "info",
          link: `/admin/students/${u.id}/progress`,
        }), 0);
      }
    }
  });

  let refreshing = false;
  window.addEventListener(AUTH_REFRESH_EVENT, async () => {
    if (refreshing) return;
    refreshing = true;
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const u = session?.user ?? null;
      if (u) roleCache.delete(u.id);
      handleSession(u);
    } finally { refreshing = false; }
  });
}

export function useAuth(): AuthState {
  const [s, setS] = useState<AuthState>(state);
  useEffect(() => {
    start();
    listeners.add(setS);
    setS(state);
    return () => { listeners.delete(setS); };
  }, []);
  return s;
}
