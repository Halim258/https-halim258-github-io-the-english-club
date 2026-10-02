import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { CalendarClock, Trash2, Video, MapPin, Star } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

// Club payment numbers — replace with the real InstaPay / Vodafone Cash details.
const PAY_NUMBER = "01554901390";

type Slot = { id: string; teacher_id: string; start_at: string; price: number };
type Tutor = { id: string; full_name: string | null; avatar_url: string | null; bio: string | null; specialties: string | null; avg_rating: number | null; review_count: number };
type Review = { id: string; rating: number; comment: string | null; student_name: string; created_at: string };

const Stars = ({ value, onPick, size = "h-4 w-4" }: { value: number; onPick?: (n: number) => void; size?: string }) => (
  <span className="inline-flex" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <button key={n} type="button" disabled={!onPick} onClick={() => onPick?.(n)} className={onPick ? "p-1" : ""} aria-label={onPick ? `${n} stars` : undefined}>
        <Star className={`${size} ${n <= Math.round(value) ? "fill-accent text-accent" : "text-muted-foreground"}`} />
      </button>
    ))}
  </span>
);
type Booking = {
  id: string; slot_id: string; student_id: string; teacher_id: string; mode: string;
  payment_method: string; payment_ref: string; status: string; meeting_link: string | null; note: string | null;
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export default function BookTutor() {
  const { user, role } = useAuth();
  const isTeacher = role === "teacher" || role === "admin";
  const isStaff = role === "admin" || role === "secretary";
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [taken, setTaken] = useState<Set<string>>(new Set());
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [tutorFilter, setTutorFilter] = useState<string>("all");
  const [picked, setPicked] = useState<Slot | null>(null);
  const [mode, setMode] = useState<"online" | "club">("online");
  const [pay, setPay] = useState<"instapay" | "vodafone_cash">("instapay");
  const [ref, setRef] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [newTime, setNewTime] = useState("");
  const [newPrice, setNewPrice] = useState("300");
  const [viewTutor, setViewTutor] = useState<Tutor | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rateFor, setRateFor] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [bio, setBio] = useState("");
  const [spec, setSpec] = useState("");
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    const [t, s, b] = await Promise.all([
      supabase.rpc("get_tutors" as never),
      supabase.from("tutor_slots" as never).select("*").gte("start_at", new Date().toISOString()).order("start_at"),
      supabase.rpc("booked_slot_ids" as never),
    ]);
    setTutors(((t.data as Tutor[]) || []));
    setSlots(((s.data as Slot[]) || []));
    setTaken(new Set(((b.data as unknown as string[]) || [])));
    if (user) {
      const mine = await supabase.from("lesson_bookings" as never).select("*").order("created_at", { ascending: false });
      setBookings((mine.data as Booking[]) || []);
    }
  }, [user]);
  useEffect(() => { load(); }, [load]);

  const me = tutors.find((t) => t.id === user?.id);
  useEffect(() => { if (me) { setBio(me.bio || ""); setSpec(me.specialties || ""); } }, [me?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const openTutor = async (t: Tutor) => {
    setViewTutor(t); setReviews([]);
    const { data } = await supabase.rpc("get_tutor_reviews" as never, { _teacher_id: t.id } as never);
    setReviews((data as Review[]) || []);
  };
  const saveProfile = async (photo_url?: string) => {
    if (!user) return;
    const row: Record<string, unknown> = { teacher_id: user.id, bio: bio.trim().slice(0, 1000) || null, specialties: spec.trim().slice(0, 200) || null, updated_at: new Date().toISOString() };
    if (photo_url) row.photo_url = photo_url;
    const { error } = await supabase.from("tutor_profiles" as never).upsert(row as never);
    if (error) return toast.error(error.message);
    toast.success("Profile saved"); load();
  };
  const uploadPhoto = async (file?: File) => {
    if (!file || !user) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) return toast.error("Please choose an image under 5 MB");
    setUploading(true);
    const path = `${user.id}/photo-${Date.now()}`;
    const up = await supabase.storage.from("tutor-photos").upload(path, file, { upsert: true, contentType: file.type });
    if (up.error) { setUploading(false); return toast.error(up.error.message); }
    const signed = await supabase.storage.from("tutor-photos").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
    setUploading(false);
    if (signed.data?.signedUrl) saveProfile(signed.data.signedUrl);
  };
  const sendReview = async () => {
    if (!rateFor) return;
    const { error } = await supabase.rpc("review_tutor" as never, { _teacher_id: rateFor, _rating: rating, _comment: comment.trim() } as never);
    if (error) return toast.error(error.message);
    toast.success("Thank you for your review!"); setRateFor(null); setComment(""); load();
  };

  const tutorName = (id: string) => tutors.find((t) => t.id === id)?.full_name || "Club teacher";
  const slotById = useMemo(() => new Map(slots.map((s) => [s.id, s])), [slots]);
  const open = slots.filter((s) => !taken.has(s.id) && (tutorFilter === "all" || s.teacher_id === tutorFilter));

  const book = async () => {
    if (!picked) return;
    setBusy(true);
    const { error } = await supabase.rpc("book_tutor_slot" as never, {
      _slot_id: picked.id, _mode: mode, _payment_method: pay, _payment_ref: ref.trim(), _note: note.trim() || null,
    } as never);
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Booked! Your teacher will confirm after checking the payment.");
    setPicked(null); setRef(""); setNote(""); load();
  };

  const addSlot = async () => {
    if (!newTime || !user) return;
    const { error } = await supabase.from("tutor_slots" as never).insert({
      teacher_id: user.id, start_at: new Date(newTime).toISOString(), price: Number(newPrice) || 0,
    } as never);
    if (error) return toast.error(error.message);
    setNewTime(""); toast.success("Time added"); load();
  };
  const removeSlot = async (id: string) => {
    const { error } = await supabase.from("tutor_slots" as never).delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  };
  const updateBooking = async (id: string, patch: Partial<Booking>) => {
    const { error } = await supabase.from("lesson_bookings" as never).update(patch as never).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Saved"); load();
  };

  const myStudentBookings = bookings.filter((b) => b.student_id === user?.id);
  const toManage = bookings.filter((b) => b.teacher_id === user?.id || (isStaff && b.student_id !== user?.id));
  const mySlots = slots.filter((s) => s.teacher_id === user?.id);

  return (
    <div className="container max-w-5xl py-10 space-y-10">
      <header className="space-y-2">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Book a lesson with a tutor</h1>
        <p className="text-muted-foreground">One-hour private lessons with our club teachers — online by video call or at the club in Alexandria.</p>
      </header>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-foreground">Choose your teacher</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tutors.map((t) => (
            <article key={t.id} className={`rounded-lg border bg-card p-4 space-y-3 ${tutorFilter === t.id ? "border-primary ring-2 ring-primary/30" : "border-border"}`}>
              <div className="flex items-center gap-3">
                {t.avatar_url ? <img src={t.avatar_url} alt={t.full_name || "Teacher"} className="h-16 w-16 rounded-full object-cover" loading="lazy" />
                  : <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center font-serif text-2xl text-primary">{(t.full_name || "T")[0]}</div>}
                <div>
                  <p className="font-serif text-lg font-bold text-foreground">{t.full_name || "Teacher"}</p>
                  {t.review_count > 0 ? <p className="text-sm text-muted-foreground flex items-center gap-1"><Stars value={Number(t.avg_rating)} /> {t.avg_rating} ({t.review_count})</p>
                    : <p className="text-sm text-muted-foreground">No reviews yet</p>}
                </div>
              </div>
              {t.specialties && <p className="text-sm font-medium text-secondary-foreground">{t.specialties}</p>}
              {t.bio && <p className="text-sm text-muted-foreground line-clamp-3">{t.bio}</p>}
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="min-h-10 flex-1" onClick={() => openTutor(t)}>Profile & reviews</Button>
                <Button size="sm" className="min-h-10 flex-1" onClick={() => setTutorFilter(tutorFilter === t.id ? "all" : t.id)}>{tutorFilter === t.id ? "Show all times" : "See times"}</Button>
              </div>
            </article>
          ))}
        </div>
        <h2 className="font-serif text-2xl font-bold text-foreground pt-4">{tutorFilter === "all" ? "Free times" : `Free times with ${tutorName(tutorFilter)}`}</h2>
        {open.length === 0 ? (
          <p className="rounded-lg border border-border bg-card p-6 text-muted-foreground">No free times yet. Please check back soon.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {open.map((s) => (
              <article key={s.id} className="rounded-lg border border-border bg-card p-4 space-y-3">
                <div className="flex items-center gap-2 text-primary"><CalendarClock className="h-4 w-4" /><span className="font-semibold">{fmt(s.start_at)}</span></div>
                <p className="font-serif text-lg text-foreground">{tutorName(s.teacher_id)}</p>
                <p className="text-sm text-muted-foreground">60 minutes · {s.price} EGP</p>
                {user ? (
                  <Button className="w-full min-h-11" onClick={() => setPicked(s)}>Book this time</Button>
                ) : (
                  <Button asChild variant="outline" className="w-full min-h-11"><Link to="/login">Sign in to book</Link></Button>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {myStudentBookings.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-foreground">My bookings</h2>
          {myStudentBookings.map((b) => {
            const s = slotById.get(b.slot_id);
            return (
              <div key={b.id} className="rounded-lg border border-border bg-card p-4 flex flex-wrap items-center gap-3 justify-between">
                <div>
                  <p className="font-semibold text-foreground">{s ? fmt(s.start_at) : "Past lesson"} · {tutorName(b.teacher_id)}</p>
                  <p className="text-sm text-muted-foreground">{b.mode === "online" ? "Online" : "At the club"} · paid by {b.payment_method === "instapay" ? "InstaPay" : "Vodafone Cash"}</p>
                  {b.meeting_link && b.status === "confirmed" && <a href={b.meeting_link} target="_blank" rel="noreferrer" className="text-sm text-primary underline">Join video call</a>}
                </div>
                {b.status === "confirmed" && <Button size="sm" variant="outline" onClick={() => { setRateFor(b.teacher_id); setRating(5); }}>Rate teacher</Button>}
                <Badge variant={b.status === "confirmed" ? "default" : b.status === "cancelled" ? "destructive" : "secondary"}>
                  {b.status === "pending" ? "Waiting for payment check" : b.status}
                </Badge>
              </div>
            );
          })}
        </section>
      )}

      {isTeacher && (
        <section className="space-y-3 rounded-lg border border-border bg-muted/40 p-5">
          <h2 className="font-serif text-2xl font-bold text-foreground">My tutor profile</h2>
          <div className="flex items-center gap-3">
            {me?.avatar_url && <img src={me.avatar_url} alt="My photo" className="h-16 w-16 rounded-full object-cover" />}
            <label className="text-sm">Photo<Input type="file" accept="image/*" disabled={uploading} onChange={(e) => uploadPhoto(e.target.files?.[0])} /></label>
          </div>
          <Input placeholder="What you teach (e.g. IELTS, Conversation, Kids)" maxLength={200} value={spec} onChange={(e) => setSpec(e.target.value)} />
          <Textarea placeholder="A short introduction for students" maxLength={1000} value={bio} onChange={(e) => setBio(e.target.value)} />
          <Button onClick={() => saveProfile()} className="min-h-10">Save profile</Button>
          <h2 className="font-serif text-2xl font-bold text-foreground pt-4">My free times (teacher)</h2>
          <div className="flex flex-wrap gap-2 items-end">
            <label className="text-sm">Date & time<Input type="datetime-local" value={newTime} onChange={(e) => setNewTime(e.target.value)} /></label>
            <label className="text-sm">Price (EGP)<Input type="number" min={0} value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="w-28" /></label>
            <Button onClick={addSlot} className="min-h-10">Add time</Button>
          </div>
          <ul className="space-y-1">
            {mySlots.map((s) => (
              <li key={s.id} className="flex items-center justify-between text-sm">
                <span>{fmt(s.start_at)} · {s.price} EGP {taken.has(s.id) && <Badge variant="secondary" className="ml-2">booked</Badge>}</span>
                <Button size="icon" variant="ghost" aria-label="Remove time" onClick={() => removeSlot(s.id)}><Trash2 className="h-4 w-4" /></Button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(isTeacher || isStaff) && toManage.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-foreground">Bookings to check</h2>
          {toManage.map((b) => {
            const s = slotById.get(b.slot_id);
            return (
              <div key={b.id} className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-foreground">{s ? fmt(s.start_at) : "Past"} · {tutorName(b.teacher_id)} · {b.mode === "online" ? "Online" : "At the club"}</p>
                <p className="text-sm text-muted-foreground">{b.payment_method === "instapay" ? "InstaPay" : "Vodafone Cash"} reference: <span className="font-mono text-foreground">{b.payment_ref}</span>{b.note ? ` · ${b.note}` : ""}</p>
                {b.mode === "online" && (
                  <Input placeholder="Video call link (Zoom / Google Meet)" defaultValue={b.meeting_link || ""}
                    onBlur={(e) => e.target.value !== (b.meeting_link || "") && updateBooking(b.id, { meeting_link: e.target.value.trim() || null })} />
                )}
                <div className="flex gap-2 items-center">
                  <Badge variant="outline">{b.status}</Badge>
                  {b.status !== "confirmed" && <Button size="sm" onClick={() => updateBooking(b.id, { status: "confirmed" })}>Payment received — confirm</Button>}
                  {b.status !== "cancelled" && <Button size="sm" variant="outline" onClick={() => updateBooking(b.id, { status: "cancelled" })}>Cancel</Button>}
                </div>
              </div>
            );
          })}
        </section>
      )}

      <Dialog open={!!viewTutor} onOpenChange={(o) => !o && setViewTutor(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto">
          {viewTutor && (
            <div className="space-y-4">
              <DialogHeader><DialogTitle className="font-serif text-2xl">{viewTutor.full_name || "Teacher"}</DialogTitle></DialogHeader>
              {viewTutor.avatar_url && <img src={viewTutor.avatar_url} alt={viewTutor.full_name || "Teacher"} className="h-40 w-40 rounded-lg object-cover mx-auto" />}
              {viewTutor.specialties && <p className="font-medium text-foreground">{viewTutor.specialties}</p>}
              {viewTutor.bio && <p className="text-muted-foreground whitespace-pre-line">{viewTutor.bio}</p>}
              <h3 className="font-serif text-lg font-bold">Reviews {viewTutor.review_count > 0 && `· ${viewTutor.avg_rating} / 5`}</h3>
              {reviews.length === 0 ? <p className="text-sm text-muted-foreground">No reviews yet.</p> : reviews.map((r) => (
                <div key={r.id} className="border-t border-border pt-2">
                  <p className="text-sm font-semibold flex items-center gap-2">{r.student_name} <Stars value={r.rating} /></p>
                  {r.comment && <p className="text-sm text-muted-foreground">{r.comment}</p>}
                </div>
              ))}
              <Button className="w-full min-h-11" onClick={() => { setTutorFilter(viewTutor.id); setViewTutor(null); }}>See free times</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!rateFor} onOpenChange={(o) => !o && setRateFor(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-serif">Rate {rateFor && tutorName(rateFor)}</DialogTitle></DialogHeader>
          <Stars value={rating} onPick={setRating} size="h-8 w-8" />
          <Textarea placeholder="How was your lesson? (optional)" maxLength={800} value={comment} onChange={(e) => setComment(e.target.value)} />
          <Button className="w-full min-h-11" onClick={sendReview}>Send review</Button>
        </DialogContent>
      </Dialog>

      <Dialog open={!!picked} onOpenChange={(o) => !o && setPicked(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-serif">Book {picked && fmt(picked.start_at)}</DialogTitle></DialogHeader>
          {picked && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">{tutorName(picked.teacher_id)} · 60 minutes · <strong className="text-foreground">{picked.price} EGP</strong></p>
              <div className="grid grid-cols-2 gap-2">
                <Button variant={mode === "online" ? "default" : "outline"} onClick={() => setMode("online")} className="min-h-11"><Video className="h-4 w-4 mr-1" />Online</Button>
                <Button variant={mode === "club" ? "default" : "outline"} onClick={() => setMode("club")} className="min-h-11"><MapPin className="h-4 w-4 mr-1" />At the club</Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button variant={pay === "instapay" ? "default" : "outline"} onClick={() => setPay("instapay")} className="min-h-11">InstaPay</Button>
                <Button variant={pay === "vodafone_cash" ? "default" : "outline"} onClick={() => setPay("vodafone_cash")} className="min-h-11">Vodafone Cash</Button>
              </div>
              <div className="rounded-md bg-muted p-3 text-sm">
                Send <strong>{picked.price} EGP</strong> by {pay === "instapay" ? "InstaPay" : "Vodafone Cash"} to <strong className="font-mono">{PAY_NUMBER}</strong>, then type the transfer reference or your sending number below.
              </div>
              <Input placeholder="Transfer reference or your phone number" value={ref} maxLength={100} onChange={(e) => setRef(e.target.value)} />
              <Input placeholder="Note for the teacher (optional)" value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} />
              <Button className="w-full min-h-11" disabled={busy || ref.trim().length < 3} onClick={book}>Confirm booking</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
