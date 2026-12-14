import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import AdminTutors from "@/components/admin/AdminTutors";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import WhatsAppBookingCard from "@/components/WhatsAppBookingCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { CalendarClock, Trash2, Video, MapPin, Search, UserPlus, ChevronDown } from "lucide-react";
import { PackageDialog, Stars, TutorCard, TutorVideo, useMessageTutor } from "@/components/tutors/TutorBits";
import { PACKAGE_CLASSES, PACKAGE_PRICE, PACKAGE_REGULAR_PRICE, Slot, Tutor, TutorPackage, fmtSlot, timeOfDay, fetchTutors, toMediaRef } from "@/lib/tutors";

type Booking = {
  id: string; slot_id: string; student_id: string; teacher_id: string; mode: string;
  payment_method: string; payment_ref: string; status: string; meeting_link: string | null; note: string | null;
};
const SUBJECTS = ["General English", "Conversation", "IELTS", "Kids", "Business", "Grammar"];

export default function BookTutor() {
  const { user, role } = useAuth();
  const isTeacher = role === "teacher" || role === "admin";
  const isStaff = role === "admin" || role === "secretary";
  const messageTutor = useMessageTutor();
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [tutorsLoaded, setTutorsLoaded] = useState(false);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [taken, setTaken] = useState<Set<string>>(new Set());
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [packages, setPackages] = useState<TutorPackage[]>([]);
  const [subject, setSubject] = useState("all");
  const [when, setWhen] = useState("any");
  const [q, setQ] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [tutorFilter, setTutorFilter] = useState("all");
  const [pkgFor, setPkgFor] = useState<Tutor | null>(null);
  const [picked, setPicked] = useState<Slot | null>(null);
  const [mode, setMode] = useState<"online" | "club">("online");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [newTime, setNewTime] = useState("");
  const [rateFor, setRateFor] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [form, setForm] = useState({ bio: "", spec: "", headline: "", languages: "", video: "" });
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    const [t, s, b] = await Promise.all([
      fetchTutors(),
      supabase.from("tutor_slots" as never).select("*").gte("start_at", new Date().toISOString()).order("start_at"),
      supabase.rpc("booked_slot_ids" as never),
    ]);
    setTutors((t.data as Tutor[]) || []);
    setTutorsLoaded(true);
    setSlots((s.data as Slot[]) || []);
    setTaken(new Set(((b.data as unknown as string[]) || [])));
    if (user) {
      const [mine, pk] = await Promise.all([
        supabase.from("lesson_bookings" as never).select("*").order("created_at", { ascending: false }),
        supabase.from("tutor_packages" as never).select("*").order("created_at", { ascending: false }),
      ]);
      setBookings((mine.data as Booking[]) || []);
      setPackages((pk.data as TutorPackage[]) || []);
    }
  }, [user]);
  useEffect(() => { load(); }, [load]);

  const me = tutors.find((t) => t.id === user?.id);
  useEffect(() => {
    if (me) setForm({ bio: me.bio || "", spec: me.specialties || "", headline: me.headline || "", languages: me.languages || "", video: me.video_url || "" });
  }, [me?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const saveProfile = async (photo_url?: string) => {
    if (!user) return;
    const row: Record<string, unknown> = {
      teacher_id: user.id, bio: form.bio.trim().slice(0, 1000) || null, specialties: form.spec.trim().slice(0, 200) || null,
      headline: form.headline.trim().slice(0, 120) || null, languages: form.languages.trim().slice(0, 150) || null,
      video_url: toMediaRef(form.video.trim().slice(0, 300)) || null, updated_at: new Date().toISOString(),
    };
    if (photo_url) row.photo_url = toMediaRef(photo_url);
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
    const signed = await supabase.storage.from("tutor-photos").createSignedUrl(path, 60 * 60);
    setUploading(false);
    if (signed.data?.signedUrl) saveProfile(signed.data.signedUrl);
  };
  const sendReview = async () => {
    if (!rateFor) return;
    const { error } = await supabase.rpc("review_tutor" as never, { _teacher_id: rateFor, _rating: rating, _comment: comment.trim() } as never);
    if (error) return toast.error(error.message);
    toast.success("Thank you for your review!"); setRateFor(null); setComment(""); load();
  };

  const tutorName = (id: string) => tutors.find((t) => t.id === id)?.full_name || "Club tutor";
  const slotById = useMemo(() => new Map(slots.map((s) => [s.id, s])), [slots]);
  const openSlots = slots.filter((s) => !taken.has(s.id));
  const noTutors = tutorsLoaded && tutors.length === 0;
  const shown = tutors.filter((t) => {
    if (t.is_listed === false) return false;
    if (subject !== "all" && !(t.specialties || "").toLowerCase().includes(subject.toLowerCase().split(" ")[0])) return false;
    if (when !== "any" && !openSlots.some((s) => s.teacher_id === t.id && timeOfDay(s.start_at) === when)) return false;
    const text = `${t.full_name} ${t.specialties} ${t.bio} ${t.headline}`.toLowerCase();
    return !q.trim() || text.includes(q.trim().toLowerCase());
  });
  const active = shown.find((t) => t.id === activeId) || shown[0];
  const times = openSlots.filter((s) => tutorFilter === "all" || s.teacher_id === tutorFilter);
  const myPkgs = packages.filter((p) => p.student_id === user?.id);
  const classesLeft = (teacherId: string) => myPkgs.filter((p) => p.teacher_id === teacherId && p.status === "confirmed")
    .reduce((n, p) => n + p.classes_total - p.classes_used, 0);

  const book = async () => {
    if (!picked) return;
    setBusy(true);
    const { error } = await supabase.rpc("book_tutor_slot" as never, {
      _slot_id: picked.id, _mode: mode, _payment_method: "instapay", _payment_ref: "package", _note: note.trim() || null,
    } as never);
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Class booked from your package!");
    setPicked(null); setNote(""); load();
  };
  const addSlot = async () => {
    if (!newTime || !user) return;
    const { error } = await supabase.from("tutor_slots" as never).insert({ teacher_id: user.id, start_at: new Date(newTime).toISOString(), price: 0 } as never);
    if (error) return toast.error(error.message);
    setNewTime(""); toast.success("Time added"); load();
  };
  const removeSlot = async (id: string) => {
    const { error } = await supabase.from("tutor_slots" as never).delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  };
  const update = async (table: string, id: string, patch: Record<string, unknown>) => {
    const { error } = await supabase.from(table as never).update(patch as never).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Saved"); load();
  };

  const myStudentBookings = bookings.filter((b) => b.student_id === user?.id);
  const toManage = bookings.filter((b) => b.teacher_id === user?.id || (isStaff && b.student_id !== user?.id));
  const pkgsToManage = packages.filter((p) => p.teacher_id === user?.id || (isStaff && p.student_id !== user?.id));
  const mySlots = slots.filter((s) => s.teacher_id === user?.id);
  const startPackage = (t: Tutor) => (user ? setPkgFor(t) : toast("Please sign in to book", { action: { label: "Sign in", onClick: () => (window.location.href = "/login") } }));

  return (
    <div className="container max-w-6xl py-10 space-y-10">
      <header className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="block text-xs font-bold uppercase tracking-widest text-primary">Private classes · Alexandria & online</span>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">English Tutors in Egypt for private classes</h1>
        <p className="text-muted-foreground text-lg">One-to-one lessons with our club teachers, built around your goals and your schedule — online by video call or at the club in Alexandria.</p>
      </header>

      {role === "admin" && (
        <Collapsible className="border border-l-4 border-l-destructive bg-card">
          <CollapsibleTrigger asChild>
            <button className="flex w-full items-center justify-between gap-3 p-4 text-left min-h-[44px]">
              <span className="flex items-center gap-2 font-serif text-lg font-bold"><UserPlus className="h-5 w-5 text-destructive" /> Manage tutors (admin)</span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">Add, edit or remove teachers <ChevronDown className="h-4 w-4" /></span>
            </button>
          </CollapsibleTrigger>
          <CollapsibleContent className="border-t p-4"><AdminTutors /></CollapsibleContent>
        </Collapsible>
      )}

      <div
        role="button"
        tabIndex={0}
        aria-label="Buy the 8-class package"
        onClick={() => { const t = shown.find((x) => x.id === activeId) ?? shown[0]; if (t) startPackage(t); else toast("No tutors available right now"); }}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); (e.currentTarget as HTMLDivElement).click(); } }}
        className="cursor-pointer transition-transform hover:-translate-y-0.5 rounded-sm border-l-4 border-primary bg-secondary text-secondary-foreground p-5 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <CalendarClock className="h-6 w-6 opacity-80" />
          <div>
            <span className="block text-xs font-bold uppercase tracking-widest opacity-80">Fixed package</span>
            <p className="text-sm opacity-80">One price for every tutor. 60-minute classes at times that suit you.</p>
          </div>
        </div>
        <div className="text-right">
          <span className="block text-xs font-bold uppercase tracking-widest text-primary">Limited offer · save {(PACKAGE_REGULAR_PRICE - PACKAGE_PRICE).toLocaleString()} EGP</span>
          <p>
            <span className="font-serif text-lg opacity-70 line-through mr-2">{PACKAGE_REGULAR_PRICE.toLocaleString()} EGP</span>
            <span className="font-serif text-2xl font-bold text-primary">{PACKAGE_PRICE.toLocaleString()} EGP</span>
            <span className="text-sm opacity-80 ml-2">per {PACKAGE_CLASSES} classes</span>
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <label className="rounded-sm border border-border bg-card px-4 py-2 transition-colors focus-within:border-secondary">
          <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">I want to learn</span>
          <Select value={subject} onValueChange={setSubject}>
            <SelectTrigger className="border-0 px-0 h-8 text-base font-medium shadow-none focus:ring-0"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">Anything</SelectItem>{SUBJECTS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
          </Select>
        </label>
        <label className="rounded-sm border border-border bg-card px-4 py-2 transition-colors focus-within:border-secondary">
          <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">I'm available</span>
          <Select value={when} onValueChange={setWhen}>
            <SelectTrigger className="border-0 px-0 h-8 text-base font-medium shadow-none focus:ring-0"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any time</SelectItem><SelectItem value="morning">Morning</SelectItem>
              <SelectItem value="afternoon">Afternoon</SelectItem><SelectItem value="evening">Evening</SelectItem>
            </SelectContent>
          </Select>
        </label>
        <label className="rounded-sm border border-border bg-card px-4 py-2 flex items-center gap-2 transition-colors focus-within:border-secondary">
          <Search className="h-5 w-5 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or keyword" className="border-0 shadow-none focus-visible:ring-0 px-0" aria-label="Search tutors" />
        </label>
      </div>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">Tutors ideal for your goals and schedule</h2>
        {noTutors ? <WhatsAppBookingCard /> : shown.length === 0 ? <p className="rounded-lg border border-border bg-card p-6 text-muted-foreground">No tutors match. Try another filter.</p> : (
          <div className="grid gap-5 lg:grid-cols-[1fr_22rem] items-start">
            <div className="space-y-4">
              {shown.map((t) => (
                <TutorCard key={t.id} t={t} active={active?.id === t.id} onActivate={() => setActiveId(t.id)}
                  onBook={() => startPackage(t)} onMessage={() => messageTutor(t.id)} />
              ))}
            </div>
            {active && (
              <aside className="hidden lg:block sticky top-24 rounded-sm border-t-4 border-primary bg-secondary text-secondary-foreground p-4 space-y-3">
                <span className="block text-[11px] font-bold uppercase tracking-widest opacity-80">Watch intro</span>
                <TutorVideo t={active} />
                <Button variant="secondary" className="w-full min-h-11 bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90 uppercase tracking-widest text-xs font-bold" onClick={() => { setTutorFilter(active.id); document.getElementById("free-times")?.scrollIntoView({ behavior: "smooth" }); }}>View full schedule</Button>
                <Button asChild variant="outline" className="w-full min-h-11 bg-transparent border-secondary-foreground/40 text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground"><Link to={`/tutors/${active.id}`}>See {(active.full_name || "tutor").trim().split(/\s+/)[0]}'s profile</Link></Button>
              </aside>
            )}
          </div>
        )}
      </section>

      {!noTutors && <section id="free-times" className="space-y-4 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-2xl font-bold text-foreground">{tutorFilter === "all" ? "Free times" : `Free times with ${tutorName(tutorFilter)}`}</h2>
          {tutorFilter !== "all" && <Button variant="ghost" onClick={() => setTutorFilter("all")}>Show all tutors</Button>}
        </div>
        <p className="text-sm text-muted-foreground">Each class uses one of your {PACKAGE_CLASSES} package classes with that tutor.</p>
        {times.length === 0 ? (
          <p className="rounded-sm border border-dashed border-border bg-card p-8 text-center text-muted-foreground">No free times yet. Please check back soon.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {times.map((s) => {
              const left = classesLeft(s.teacher_id);
              const t = tutors.find((x) => x.id === s.teacher_id);
              return (
                <article key={s.id} className="rounded-sm border border-border border-l-4 border-l-secondary bg-card p-4 space-y-3 transition-shadow hover:shadow-md">
                  <div className="flex items-center gap-2 text-primary"><CalendarClock className="h-4 w-4" /><span className="font-semibold">{fmtSlot(s.start_at)}</span></div>
                  <p className="font-serif text-lg text-foreground">{tutorName(s.teacher_id)}</p>
                  <p className="text-sm text-muted-foreground">60 minutes{user && left > 0 ? ` · ${left} classes left` : ""}</p>
                  {!user ? <Button asChild variant="outline" className="w-full min-h-11"><Link to="/login">Sign in to book</Link></Button>
                    : left > 0 ? <Button className="w-full min-h-11" onClick={() => setPicked(s)}>Book this class</Button>
                    : myPkgs.some((p) => p.teacher_id === s.teacher_id && p.status === "pending") ? <Button variant="outline" disabled className="w-full min-h-11">Payment being checked — booking opens soon</Button>
                    : <Button variant="outline" className="w-full min-h-11" onClick={() => t && setPkgFor(t)}>Pay {PACKAGE_PRICE.toLocaleString()} EGP first to book</Button>}
                </article>
              );
            })}
          </div>
        )}
      </section>}

      {myPkgs.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2"><h2 className="font-serif text-2xl font-bold text-foreground">My packages</h2><Button asChild variant="outline"><Link to="/my-classes">Open my class calendar</Link></Button></div>
          {myPkgs.map((p) => (
            <div key={p.id} className="rounded-lg border border-border bg-card p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-foreground">{tutorName(p.teacher_id)} · {p.classes_total} classes</p>
                <p className="text-sm text-muted-foreground">{p.status === "confirmed" ? `${p.classes_total - p.classes_used} classes left` : `Paid by ${p.payment_method === "instapay" ? "InstaPay" : p.payment_method === "orange_cash" ? "Orange Cash" : "Vodafone Cash"}`}</p>
              </div>
              <Badge variant={p.status === "confirmed" ? "default" : p.status === "cancelled" ? "destructive" : "secondary"}>
                {p.status === "pending" ? "Waiting for payment check" : p.status}
              </Badge>
            </div>
          ))}
        </section>
      )}

      {myStudentBookings.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-foreground">My classes</h2>
          {myStudentBookings.map((b) => {
            const s = slotById.get(b.slot_id);
            return (
              <div key={b.id} className="rounded-lg border border-border bg-card p-4 flex flex-wrap items-center gap-3 justify-between">
                <div>
                  <p className="font-semibold text-foreground">{s ? fmtSlot(s.start_at) : "Past class"} · {tutorName(b.teacher_id)}</p>
                  <p className="text-sm text-muted-foreground">{b.mode === "online" ? "Online" : "At the club"}</p>
                  {b.meeting_link && b.status === "confirmed" && <a href={b.meeting_link} target="_blank" rel="noreferrer" className="text-sm text-primary underline">Join video call</a>}
                </div>
                {b.status === "confirmed" && <Button size="sm" variant="outline" onClick={() => { setRateFor(b.teacher_id); setRating(5); }}>Rate tutor</Button>}
                <Badge variant={b.status === "confirmed" ? "default" : b.status === "cancelled" ? "destructive" : "secondary"}>{b.status === "pending" ? "Waiting" : b.status}</Badge>
              </div>
            );
          })}
        </section>
      )}

      {isTeacher && (
        <section id="my-tutor-page" className="scroll-mt-24 space-y-3 rounded-lg border border-border bg-muted/40 p-5">
          <h2 className="font-serif text-2xl font-bold text-foreground">My tutor page</h2>
          {me && <Link to={`/tutors/${me.id}`} className="text-sm underline text-primary">Open my public page</Link>}
          <div className="flex items-center gap-3">
            {me?.avatar_url && <img src={me.avatar_url} alt="My photo" className="h-16 w-16 rounded-md object-cover" />}
            <label className="text-sm">Photo<Input type="file" accept="image/*" disabled={uploading} onChange={(e) => uploadPhoto(e.target.files?.[0])} /></label>
          </div>
          <Input placeholder="Headline (e.g. Patient and goal-focused)" maxLength={120} value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} />
          <Input placeholder="What you teach (e.g. IELTS, Conversation, Kids)" maxLength={200} value={form.spec} onChange={(e) => setForm({ ...form, spec: e.target.value })} />
          <Input placeholder="Languages you speak (e.g. Arabic (Native), English (C2))" maxLength={150} value={form.languages} onChange={(e) => setForm({ ...form, languages: e.target.value })} />
          <Input placeholder="Introduction video — YouTube link (optional)" maxLength={300} value={form.video} onChange={(e) => setForm({ ...form, video: e.target.value })} />
          <Textarea placeholder="Introduce yourself to students" maxLength={1000} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          <Button onClick={() => saveProfile()} className="min-h-10">Save profile</Button>
          <h2 className="font-serif text-2xl font-bold text-foreground pt-4">My free times</h2>
          <div className="flex flex-wrap gap-2 items-end">
            <label className="text-sm">Date & time<Input type="datetime-local" value={newTime} onChange={(e) => setNewTime(e.target.value)} /></label>
            <Button onClick={addSlot} className="min-h-10">Add time</Button>
          </div>
          <ul className="space-y-1">
            {mySlots.map((s) => (
              <li key={s.id} className="flex items-center justify-between text-sm">
                <span>{fmtSlot(s.start_at)} {taken.has(s.id) && <Badge variant="secondary" className="ml-2">booked</Badge>}</span>
                <Button size="icon" variant="ghost" aria-label="Remove time" onClick={() => removeSlot(s.id)}><Trash2 className="h-4 w-4" /></Button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(isTeacher || isStaff) && pkgsToManage.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-foreground">Packages to check</h2>
          {pkgsToManage.map((p) => (
            <div key={p.id} className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="font-semibold text-foreground">{tutorName(p.teacher_id)} · {PACKAGE_PRICE.toLocaleString()} EGP · {p.classes_used}/{p.classes_total} used</p>
              <p className="text-sm text-muted-foreground">{p.payment_method === "instapay" ? "InstaPay" : p.payment_method === "orange_cash" ? "Orange Cash" : "Vodafone Cash"} reference: <span className="font-mono text-foreground">{p.payment_ref}</span>{p.note ? ` · ${p.note}` : ""}</p>
              <div className="flex gap-2 items-center">
                <Badge variant="outline">{p.status}</Badge>
                {p.status !== "confirmed" && <Button size="sm" onClick={() => update("tutor_packages", p.id, { status: "confirmed" })}>Payment received — confirm</Button>}
                {p.status !== "cancelled" && <Button size="sm" variant="outline" onClick={() => update("tutor_packages", p.id, { status: "cancelled" })}>Cancel</Button>}
              </div>
            </div>
          ))}
        </section>
      )}

      {(isTeacher || isStaff) && toManage.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-foreground">Booked classes</h2>
          {toManage.map((b) => {
            const s = slotById.get(b.slot_id);
            return (
              <div key={b.id} className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-foreground">{s ? fmtSlot(s.start_at) : "Past"} · {tutorName(b.teacher_id)} · {b.mode === "online" ? "Online" : "At the club"}</p>
                {b.note && <p className="text-sm text-muted-foreground">{b.note}</p>}
                {b.mode === "online" && (
                  <Input placeholder="Video call link (Zoom / Google Meet)" defaultValue={b.meeting_link || ""}
                    onBlur={(e) => e.target.value !== (b.meeting_link || "") && update("lesson_bookings", b.id, { meeting_link: e.target.value.trim() || null })} />
                )}
                <div className="flex gap-2 items-center">
                  <Badge variant="outline">{b.status}</Badge>
                  {b.status !== "cancelled" && <Button size="sm" variant="outline" onClick={() => update("lesson_bookings", b.id, { status: "cancelled" })}>Cancel class (gives the class back)</Button>}
                </div>
              </div>
            );
          })}
        </section>
      )}

      <PackageDialog tutor={pkgFor} onClose={() => setPkgFor(null)} onDone={load} />

      <Dialog open={!!rateFor} onOpenChange={(o) => !o && setRateFor(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-serif">Rate {rateFor && tutorName(rateFor)}</DialogTitle></DialogHeader>
          <Stars value={rating} onPick={setRating} size="h-8 w-8" />
          <Textarea placeholder="How was your class? (optional)" maxLength={800} value={comment} onChange={(e) => setComment(e.target.value)} />
          <Button className="w-full min-h-11" onClick={sendReview}>Send review</Button>
        </DialogContent>
      </Dialog>

      <Dialog open={!!picked} onOpenChange={(o) => !o && setPicked(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-serif">Book {picked && fmtSlot(picked.start_at)}</DialogTitle></DialogHeader>
          {picked && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">{tutorName(picked.teacher_id)} · 60 minutes · uses 1 of your {classesLeft(picked.teacher_id)} classes left</p>
              <div className="grid grid-cols-2 gap-2">
                <Button variant={mode === "online" ? "default" : "outline"} onClick={() => setMode("online")} className="min-h-11"><Video className="h-4 w-4 mr-1" />Online</Button>
                <Button variant={mode === "club" ? "default" : "outline"} onClick={() => setMode("club")} className="min-h-11"><MapPin className="h-4 w-4 mr-1" />At the club</Button>
              </div>
              <Input placeholder="Note for the tutor (optional)" value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} />
              <Button className="w-full min-h-11" disabled={busy} onClick={book}>Confirm class</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
