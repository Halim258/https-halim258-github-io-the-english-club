import { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import { Bell, Trash2, Sparkles, Trophy, BookOpen, Flame, Info, MoreHorizontal, Settings, Filter, Search, X, Check, ExternalLink, BellOff, Mail, CheckCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { loadPrefs, playNotifSound, groupByRecency, stackDuplicates, NOTIF_CATEGORIES, isQuietNow, ROLE_SECTIONS, roleKind, sectionOf, savePrefs, showDesktopNotification, setTitleBadge, type NotifCategory } from "@/lib/notification-prefs";
import { showRichNotifToast } from "@/lib/notification-toast";
import { toast } from "sonner";
import NotificationPreferences from "./NotificationPreferences";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  link: string | null;
  created_at: string;
}

const typeIcons: Record<string, React.ElementType> = {
  achievement: Trophy,
  lesson: BookOpen,
  streak: Flame,
  tip: Sparkles,
  info: Info,
};

// Facebook-style circular avatar backgrounds per notification type
const typeAvatar: Record<string, string> = {
  achievement: "bg-gradient-to-br from-amber-400 to-orange-500 text-white",
  lesson: "bg-gradient-to-br from-primary to-primary/70 text-primary-foreground",
  streak: "bg-gradient-to-br from-orange-500 to-red-500 text-white",
  tip: "bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white",
  info: "bg-gradient-to-br from-sky-500 to-blue-600 text-white",
};

function timeAgo(date: string) {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d`;
  const wks = Math.floor(days / 7);
  return `${wks}w`;
}

export default function NotificationBell() {
  const { user, role } = useAuth();
  const isAdmin = role === "admin" || role === "secretary";
  const kind = roleKind(role);
  const sections = ROLE_SECTIONS[kind];
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"all" | "unread">("all");
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [showPrefs, setShowPrefs] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(20);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;
  const visible = useMemo(() => {
    let list = tab === "unread" ? notifications.filter(n => !n.read) : notifications;
    if (categoryFilter !== "all") list = list.filter(n => sectionOf(n, kind) === categoryFilter);
    const q = query.trim().toLowerCase();
    if (q) list = list.filter(n => (n.title + " " + n.message).toLowerCase().includes(q));
    return stackDuplicates(list);
  }, [notifications, tab, categoryFilter, query, kind]);
  const grouped = useMemo(() => groupByRecency(visible), [visible]);

  useEffect(() => {
    if (!user) return;

    const load = async () => {
      const { data } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(limit);
      if (data) {
        setNotifications(data as Notification[]);
        setHasMore(data.length === limit);
      }
      setLoading(false);
    };

    load();

    // Realtime subscription
    const channel = supabase
      .channel(`user-notifications-${user.id}-${Math.random().toString(36).slice(2)}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${user.id}` },
        (payload) => {
          const n = payload.new as Notification;
          setNotifications(prev => [n, ...prev]);
          const prefs = loadPrefs();
          const muted = prefs.muted.includes(n.type as NotifCategory);
          const quiet = isQuietNow(prefs);
          if (!muted && !quiet) {
            if (prefs.sound) playNotifSound();
            if (prefs.toast) {
              showRichNotifToast({ title: n.title, message: n.message, type: n.type, link: n.link });
            }
            if (prefs.desktop) showDesktopNotification(n.title, n.message);
          }
        }
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "notifications", filter: `user_id=eq.${user.id}` },
        (payload) => {
          const updated = payload.new as Notification;
          setNotifications(prev => prev.map(n => n.id === updated.id ? updated : n));
        }
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "notifications", filter: `user_id=eq.${user.id}` },
        (payload) => {
          const removed = payload.old as Pick<Notification, "id">;
          setNotifications(prev => prev.filter(n => n.id !== removed.id));
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [user, limit]);

  // Live unread count in the browser tab title
  useEffect(() => {
    if (!loadPrefs().titleBadge) { setTitleBadge(0); return; }
    setTitleBadge(unreadCount);
    return () => setTitleBadge(0);
  }, [unreadCount]);

  const loadMore = () => {
    setLoadingMore(true);
    setLimit(l => l + 20);
    setTimeout(() => setLoadingMore(false), 400);
  };

  // Close on outside click / ESC, and toggle with the "n" shortcut
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const keys = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); return; }
      const el = e.target as HTMLElement | null;
      const typing = !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
      if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "n") {
        e.preventDefault();
        setOpen(v => !v);
        setShowPrefs(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", keys);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", keys);
    };
  }, []);

  const markAsRead = async (ids: string | string[]) => {
    const list = Array.isArray(ids) ? ids : [ids];
    if (list.length === 0) return;
    setNotifications(prev => prev.map(n => list.includes(n.id) ? { ...n, read: true } : n));
    const { error } = await supabase.from("notifications").update({ read: true }).in("id", list);
    if (error) toast.error("Couldn't update that notification");
  };

  const markAsUnread = async (ids: string[]) => {
    setNotifications(prev => prev.map(n => ids.includes(n.id) ? { ...n, read: false } : n));
    const { error } = await supabase.from("notifications").update({ read: false }).in("id", ids);
    if (error) toast.error("Couldn't update that notification");
  };

  const muteType = (type: string) => {
    const prefs = loadPrefs();
    if (!prefs.muted.includes(type as NotifCategory)) {
      savePrefs({ ...prefs, muted: [...prefs.muted, type as NotifCategory] });
    }
    toast("Pop-ups and sounds for this kind are off", { description: "They'll still appear in this list. Change it in settings." });
  };

  const markVisibleAsRead = async () => {
    const unreadIds = notifications.filter(n => !n.read).map(n => n.id);
    if (unreadIds.length === 0) return;
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    const { error } = await supabase.from("notifications").update({ read: true }).in("id", unreadIds);
    if (error) toast.error("Couldn't update your notifications");
  };

  useEffect(() => {
    if (open && unreadCount > 0) void markVisibleAsRead();
    // Opening the panel means the currently loaded notifications have been seen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const restore = async (rows: Notification[]) => {
    if (!user || rows.length === 0) return;
    setNotifications(prev => [...rows, ...prev].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    ));
    const { error } = await supabase
      .from("notifications")
      .insert(rows.map(r => ({ ...r, user_id: user.id })));
    if (error) toast.error("Couldn't restore notifications");
  };

  const deleteNotification = async (ids: string | string[]) => {
    const list = Array.isArray(ids) ? ids : [ids];
    if (list.length === 0) return;
    const removed = notifications.filter(n => list.includes(n.id));
    setNotifications(prev => prev.filter(n => !list.includes(n.id)));
    const { error } = await supabase.from("notifications").delete().in("id", list);
    if (error) {
      setNotifications(prev => [...removed, ...prev]);
      toast.error("Couldn't remove that notification");
      return;
    }
    toast(`${removed.length > 1 ? `${removed.length} notifications` : "Notification"} removed`, {
      action: { label: "Undo", onClick: () => restore(removed) },
    });
  };

  const deleteAllRead = async () => {
    if (!user) return;
    const removed = notifications.filter(n => n.read);
    if (removed.length === 0) return;
    setNotifications(prev => prev.filter(n => !n.read));
    const { error } = await supabase.from("notifications").delete().in("id", removed.map(n => n.id));
    if (error) {
      setNotifications(prev => [...removed, ...prev]);
      toast.error("Couldn't clear read notifications");
      return;
    }
    toast(`Cleared ${removed.length} read notification${removed.length > 1 ? "s" : ""}`, {
      action: { label: "Undo", onClick: () => restore(removed) },
    });
  };

  if (!user) return null;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => { setOpen(!open); setShowPrefs(false); }}
        className="relative flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
        aria-label="Notifications"
      >
        <Bell className={`h-[18px] w-[18px] ${unreadCount > 0 ? "text-foreground" : ""}`} />
        {unreadCount > 0 && (
          <>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute right-0 top-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground ring-2 ring-background"
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </motion.span>
          </>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-50 flex flex-col overflow-hidden border bg-card shadow-2xl sm:absolute sm:inset-x-auto sm:bottom-auto sm:right-0 sm:top-full sm:mt-2 sm:block sm:max-h-[min(76vh,620px)] sm:w-[min(94vw,400px)] sm:rounded-md"
          >
            {/* Header — Facebook style */}
            <div className="px-4 pt-3 pb-2">
              <div className="flex items-center justify-between">
                <div><h3 className="text-xl font-extrabold tracking-tight font-display">Notifications</h3><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">{kind === "admin" ? "Admin desk" : kind === "teacher" ? "Teacher desk" : "Your learning"}</p></div>
                <div className="flex items-center gap-1">
                  {notifications.length > 0 && (
                    <button
                      onClick={deleteAllRead}
                      className="flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                      aria-label="Clear viewed notifications"
                      title="Clear viewed notifications"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    onClick={() => setShowPrefs(v => !v)}
                    className={`flex h-11 w-11 items-center justify-center transition-colors ${showPrefs ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-muted"}`}
                    title="Notification settings"
                  >
                    <Settings className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setOpen(false)}
                    className="flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:bg-muted sm:hidden"
                    aria-label="Close notifications"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {!showPrefs && (
              <>
              {/* Search */}
              <div className="mt-2 relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search notifications"
                  className="w-full rounded-full bg-muted/60 pl-8 pr-8 py-1.5 text-[12px] outline-none focus:bg-muted transition-colors placeholder:text-muted-foreground/70"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground hover:bg-muted"
                    aria-label="Clear search"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
              {/* Tabs */}
              <div className="mt-2 flex items-center gap-1.5">
                {(["all", "unread"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      tab === t
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {t === "all" ? "All" : `Unread${unreadCount ? ` (${unreadCount})` : ""}`}
                  </button>
                ))}
              </div>
              {/* Category filter chips */}
              <div className="mt-2 -mx-1 flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
                <button
                  onClick={() => setCategoryFilter("all")}
                  className={`shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                    categoryFilter === "all" ? "bg-foreground text-background border-foreground" : "border-transparent bg-muted text-muted-foreground hover:bg-muted/70"
                  }`}
                >
                  <Filter className="h-3 w-3" /> All types
                </button>
                {sections.map(c => (
                  <button
                    key={c.key}
                    onClick={() => setCategoryFilter(c.key)}
                    className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                      categoryFilter === c.key ? "bg-foreground text-background border-foreground" : "border-transparent bg-muted text-muted-foreground hover:bg-muted/70"
                    }`}
                  >
                    {c.label}
                    {(() => { const k = notifications.filter(n => !n.read && sectionOf(n, kind) === c.key).length; return k ? <span className="ml-1 text-primary">{k}</span> : null; })()}
                  </button>
                ))}
              </div>
              </>
              )}
            </div>

            {showPrefs ? (
              <NotificationPreferences onClose={() => setShowPrefs(false)} />
            ) : (
            <div className="min-h-0 flex-1 overflow-y-auto px-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] sm:max-h-[460px]">
              {loading ? (
                <div className="space-y-1 py-1">
                  {[0, 1, 2, 3].map(i => (
                    <div key={i} className="flex gap-3 px-2.5 py-2.5">
                      <div className="h-12 w-12 shrink-0 rounded-full bg-muted animate-pulse" />
                      <div className="flex-1 space-y-2 py-1">
                        <div className="h-3 w-3/4 rounded bg-muted animate-pulse" />
                        <div className="h-2.5 w-1/3 rounded bg-muted animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : visible.length === 0 ? (
                <div className="py-14 text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                    <Bell className="h-6 w-6 text-muted-foreground/60" />
                  </div>
                  <p className="text-sm font-semibold">
                    {tab === "unread" ? "You're all caught up" : "No notifications yet"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {tab === "unread" ? "New alerts will show up here." : kind === "admin" ? "Payments, sign-ups and student activity will appear here." : kind === "teacher" ? "Bookings and messages from your students will appear here." : "Complete lessons to earn achievements!"}
                  </p>
                </div>
              ) : (
                grouped.map(group => (
                  <div key={group.label}>
                    <div className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      {group.label}
                    </div>
                    {group.items.map((n) => {
                  const Icon = typeIcons[n.type] || Info;
                  const avatar = typeAvatar[n.type] || typeAvatar.info;
                  const row = (
                    <div
                      className={`relative flex gap-3 px-2.5 py-2.5 rounded-xl transition-colors hover:bg-muted/60 group cursor-pointer`}
                    >
                      {/* Avatar with small badge icon (FB style) */}
                      <div className="relative shrink-0">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-full ${avatar} shadow-sm`}>
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>

                      <div className="flex-1 min-w-0 pr-6">
                        <p className={`text-[13px] leading-snug ${!n.read ? "font-semibold text-foreground" : "text-foreground/85"}`}>
                          <span className="font-bold">{n.title}</span>
                          <span className="mx-1 text-muted-foreground">·</span>
                          <span className="font-normal">{n.message}</span>
                        </p>
                        <div className="mt-1 flex items-center gap-1.5">
                          <p className={`text-[11px] font-medium ${!n.read ? "text-primary" : "text-muted-foreground"}`}>
                            {timeAgo(n.created_at)}
                          </p>
                          {n.stackCount > 1 && (
                            <span className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-bold text-muted-foreground">
                              ×{n.stackCount}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Unread blue dot */}
                      {!n.read && (
                        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-primary" />
                      )}

                      {/* Hover menu (three dots) */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setMenuFor(menuFor === n.id ? null : n.id);
                        }}
                        className={`absolute right-1.5 top-1.5 rounded-full p-1.5 bg-card border shadow-sm transition-opacity ${
                          menuFor === n.id ? "opacity-100" : "opacity-70 hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                        }`}
                        title="Options"
                      >
                        <MoreHorizontal className="h-3.5 w-3.5" />
                      </button>

                      {menuFor === n.id && (
                        <div
                          className="absolute right-1.5 top-9 z-10 w-56 rounded-xl border bg-popover shadow-xl overflow-hidden"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {n.link && (
                            <Link to={n.link} onClick={() => { markAsRead(n.stackedIds); setMenuFor(null); setOpen(false); }} className="flex w-full items-center gap-2 px-3 py-2.5 text-xs hover:bg-muted">
                              <ExternalLink className="h-3.5 w-3.5" /> Open
                            </Link>
                          )}
                          <button
                            onClick={(e) => { e.preventDefault(); n.read ? markAsUnread(n.stackedIds) : markAsRead(n.stackedIds); setMenuFor(null); }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs hover:bg-muted"
                          >
                            {n.read ? <><Mail className="h-3.5 w-3.5" /> Mark as unread</> : <><Check className="h-3.5 w-3.5" /> Mark as read</>}
                          </button>
                          <button
                            onClick={(e) => { e.preventDefault(); muteType(n.type); setMenuFor(null); }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs hover:bg-muted"
                          >
                            <BellOff className="h-3.5 w-3.5" /> Turn off pop-ups like this
                          </button>
                          <button
                            onClick={(e) => { e.preventDefault(); deleteNotification(n.stackedIds); setMenuFor(null); }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-3.5 w-3.5" /> {n.stackCount > 1 ? `Remove all ${n.stackCount}` : "Remove"}
                          </button>
                        </div>
                      )}
                    </div>
                  );

                  if (n.link) {
                    return (
                      <Link
                        key={n.id}
                        to={n.link}
                        onClick={() => { markAsRead(n.stackedIds); setOpen(false); }}
                        className="block"
                      >
                        {row}
                      </Link>
                    );
                  }
                  return (
                    isAdmin ? (
                      <Link key={n.id} to="/admin/student-activity" onClick={() => { markAsRead(n.stackedIds); setOpen(false); }} className="block">
                        {row}
                      </Link>
                    ) : (
                      <Link key={n.id} to="/dashboard" onClick={() => { markAsRead(n.stackedIds); setOpen(false); }} className="block">
                        {row}
                      </Link>
                    )
                  );
                    })}
                  </div>
                ))
              )}
              {hasMore && visible.length > 0 && (
                <button
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="mt-1 w-full rounded-xl py-2 text-xs font-semibold text-primary hover:bg-muted transition-colors disabled:opacity-60"
                >
                  {loadingMore ? "Loading…" : "Load older notifications"}
                </button>
              )}
            </div>
            )}

            {/* Footer */}
            <div className="border-t bg-muted/20 px-2 py-1.5">
              <Link
                to="/notifications"
                onClick={() => setOpen(false)}
                className="block text-center text-xs font-semibold text-primary hover:bg-muted rounded-lg py-2 transition-colors"
              >
                See all notifications
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
