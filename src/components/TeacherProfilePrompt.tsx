import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle2, Circle, Camera, Video, FileText, CalendarClock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const DISMISS_KEY = "teacher-profile-prompt-dismissed";

export default function TeacherProfilePrompt() {
  const { user, role } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<{ key: string; label: string; done: boolean; icon: typeof Camera }[]>([]);

  useEffect(() => {
    if (!user || role !== "teacher") return;
    if (location.pathname.startsWith("/book-tutor")) return;
    if (sessionStorage.getItem(DISMISS_KEY)) return;
    let cancelled = false;
    (async () => {
      const [profileRes, slotsRes] = await Promise.all([
        supabase.from("tutor_profiles").select("photo_url, video_url, bio").eq("teacher_id", user.id).maybeSingle(),
        supabase.from("tutor_slots").select("id", { count: "exact", head: true }).eq("teacher_id", user.id).gte("start_at", new Date().toISOString()),
      ]);
      if (cancelled) return;
      const p = profileRes.data;
      const list = [
        { key: "photo", label: "Profile picture", done: !!p?.photo_url, icon: Camera },
        { key: "video", label: "Introduction video", done: !!p?.video_url, icon: Video },
        { key: "bio", label: "Description about you", done: !!p?.bio?.trim(), icon: FileText },
        { key: "slots", label: "Available times", done: (slotsRes.count ?? 0) > 0, icon: CalendarClock },
      ];
      setItems(list);
      if (list.some((i) => !i.done)) setOpen(true);
    })();
    return () => { cancelled = true; };
  }, [user, role, location.pathname]);

  const close = () => {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setOpen(false);
  };

  const doneCount = items.filter((i) => i.done).length;

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? setOpen(true) : close())}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Complete your teacher profile</DialogTitle>
          <DialogDescription>
            Students can find and book you once your page is complete. {doneCount} of {items.length} done.
          </DialogDescription>
        </DialogHeader>
        <ul className="space-y-2">
          {items.map((i) => (
            <li key={i.key} className="flex items-center gap-3 rounded-md border border-border bg-muted/40 p-3">
              <i.icon className="h-4 w-4 text-muted-foreground" />
              <span className="flex-1 text-sm font-medium">{i.label}</span>
              {i.done ? <CheckCircle2 className="h-5 w-5 text-primary" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
            </li>
          ))}
        </ul>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={close}>Later</Button>
          <Button onClick={() => { close(); navigate("/book-tutor#my-tutor-page"); }}>Complete now</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
