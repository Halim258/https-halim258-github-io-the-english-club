import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Star, GraduationCap, Languages, Sparkles, Video, MapPin } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PACKAGE_CLASSES, PACKAGE_PRICE, PACKAGE_REGULAR_PRICE, PAY_NUMBER, Tutor, youtubeEmbed } from "@/lib/tutors";

export const Stars = ({ value, onPick, size = "h-4 w-4" }: { value: number; onPick?: (n: number) => void; size?: string }) => (
  <span className="inline-flex" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <button key={n} type="button" disabled={!onPick} onClick={() => onPick?.(n)} className={onPick ? "p-1" : ""} aria-label={onPick ? `${n} stars` : undefined}>
        <Star className={`${size} ${n <= Math.round(value) ? "fill-accent text-accent" : "text-muted-foreground"}`} />
      </button>
    ))}
  </span>
);

export const EgyptFlag = () => (
  <span role="img" aria-label="Egypt" title="Egypt" className="text-lg leading-none">🇪🇬</span>
);

export const TutorPhoto = ({ t, className }: { t: Tutor; className: string }) =>
  t.avatar_url ? <img src={t.avatar_url} alt={t.full_name || "Tutor"} className={`${className} object-cover`} loading="lazy" />
    : <div className={`${className} bg-muted flex items-center justify-center font-serif text-4xl text-primary`}>{(t.full_name || "T")[0]}</div>;

export const TutorVideo = ({ t }: { t: Tutor }) => {
  const src = youtubeEmbed(t.video_url);
  return src ? (
    <iframe src={src} title={`${t.full_name || "Tutor"} introduction video`} className="aspect-video w-full rounded-md border border-border"
      allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" loading="lazy" />
  ) : t.video_url ? (
    <video src={t.video_url} controls preload="metadata" poster={t.avatar_url || undefined} className="aspect-video w-full rounded-md border border-border bg-muted" />
  ) : <TutorPhoto t={t} className="aspect-video w-full rounded-md" />;
};

export function useMessageTutor() {
  const { user } = useAuth();
  const navigate = useNavigate();
  return async (teacherId: string) => {
    if (!user) return navigate("/login");
    const { data, error } = await supabase.rpc("get_or_create_direct_conversation", { _other_user: teacherId });
    if (error) return toast.error(error.message);
    navigate(`/messages/${data}`);
  };
}

export function PackageDialog({ tutor, onClose, onDone }: { tutor: Tutor | null; onClose: () => void; onDone?: () => void }) {
  const [mode, setMode] = useState<"online" | "club">("online");
  const [pay, setPay] = useState<"instapay" | "orange_cash">("instapay");
  const [ref, setRef] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    if (!tutor) return;
    setBusy(true);
    const { error } = await supabase.rpc("book_tutor_package" as never, {
      _teacher_id: tutor.id, _mode: mode, _payment_method: pay, _payment_ref: ref.trim(), _note: note.trim() || null,
    } as never);
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Package requested! Your tutor will confirm after checking the payment.");
    setRef(""); setNote(""); onClose(); onDone?.();
  };
  return (
    <Dialog open={!!tutor} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader><DialogTitle className="font-serif">{PACKAGE_CLASSES}-class package with {tutor?.full_name || "your tutor"}</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">{PACKAGE_CLASSES} private classes · 60 minutes each · <span className="line-through mr-1">{PACKAGE_REGULAR_PRICE.toLocaleString()} EGP</span><strong className="text-primary">{PACKAGE_PRICE.toLocaleString()} EGP</strong></p>
          <div className="grid grid-cols-2 gap-2">
            <Button variant={mode === "online" ? "default" : "outline"} onClick={() => setMode("online")} className="min-h-11"><Video className="h-4 w-4 mr-1" />Online</Button>
            <Button variant={mode === "club" ? "default" : "outline"} onClick={() => setMode("club")} className="min-h-11"><MapPin className="h-4 w-4 mr-1" />At the club</Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant={pay === "instapay" ? "default" : "outline"} onClick={() => setPay("instapay")} className="min-h-11">InstaPay</Button>
            <Button variant={pay === "orange_cash" ? "default" : "outline"} onClick={() => setPay("orange_cash")} className="min-h-11">Orange Cash</Button>
          </div>
          <div className="rounded-md bg-muted p-3 text-sm">
            Send <strong>{PACKAGE_PRICE.toLocaleString()} EGP</strong> by {pay === "instapay" ? "InstaPay" : "Orange Cash"} to <strong className="font-mono">{PAY_NUMBER}</strong>, then type the transfer reference or your sending number below.
          </div>
          <Input placeholder="Transfer reference or your phone number" value={ref} maxLength={100} onChange={(e) => setRef(e.target.value)} />
          <Input placeholder="Your goals or a note for the tutor (optional)" value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} />
          <Button className="w-full min-h-11" disabled={busy || ref.trim().length < 3} onClick={submit}>Send payment for checking</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function TutorCard({ t, active, onActivate, onBook, onMessage }: {
  t: Tutor; active: boolean; onActivate: () => void; onBook: () => void; onMessage: () => void;
}) {
  const first = (t.full_name || "Tutor").trim().split(/\s+/)[0];
  return (
    <article onMouseEnter={onActivate} onFocus={onActivate}
      className={`rounded-lg border-2 bg-card p-5 grid gap-5 sm:grid-cols-[9rem_1fr] md:grid-cols-[9rem_1fr_13rem] transition-colors ${active ? "border-foreground" : "border-border"}`}>
      <Link to={`/tutors/${t.id}`}><TutorPhoto t={t} className="h-36 w-36 rounded-md" /></Link>
      <div className="space-y-2 min-w-0">
        <h3 className="font-serif text-2xl font-bold text-foreground flex items-center gap-2">
          <Link to={`/tutors/${t.id}`} className="hover:underline">{t.full_name || "Tutor"}</Link> <EgyptFlag />
        </h3>
        <p className="flex items-center gap-2 text-muted-foreground"><GraduationCap className="h-4 w-4" />{t.specialties || "English"}</p>
        <p className="flex items-center gap-2 text-muted-foreground"><Languages className="h-4 w-4" />Speaks {t.languages || "Arabic (Native), English"}</p>
        {t.headline && <span className="inline-flex items-center gap-1 rounded bg-secondary px-2 py-0.5 text-sm text-secondary-foreground"><Sparkles className="h-3.5 w-3.5" />{t.headline}</span>}
        {t.bio && <p className="text-foreground line-clamp-3">{t.bio}</p>}
        <Link to={`/tutors/${t.id}`} className="font-medium underline text-foreground">Learn more</Link>
      </div>
      <div className="space-y-3 sm:col-span-2 md:col-span-1">
        <div className="grid grid-cols-3 gap-2">
          <div><p className="font-bold text-lg flex items-center gap-1">{t.review_count > 0 ? t.avg_rating : "New"}{t.review_count > 0 && <Star className="h-4 w-4 fill-foreground" />}</p><p className="text-xs text-muted-foreground">{t.review_count} reviews</p></div>
          <div><p className="font-bold text-lg">{t.student_count}</p><p className="text-xs text-muted-foreground">students</p></div>
          <div><p className="font-bold text-lg">{t.lesson_count}</p><p className="text-xs text-muted-foreground">lessons</p></div>
        </div>
        <Button className="w-full min-h-11" onClick={onBook}>Book {PACKAGE_CLASSES}-class package</Button>
        {t.has_account !== false && <Button variant="outline" className="w-full min-h-11" onClick={onMessage}>Send message</Button>}
        <Link to={`/tutors/${t.id}`} className="block text-center text-sm underline text-muted-foreground md:hidden">See {first}'s profile</Link>
      </div>
    </article>
  );
}
