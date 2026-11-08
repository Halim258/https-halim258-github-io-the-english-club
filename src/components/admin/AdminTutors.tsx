import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Pencil, Plus, UserPlus, Search, Trash2, Eye, EyeOff, CalendarClock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { TutorPhoto, TutorVideo } from "@/components/tutors/TutorBits";
import { Tutor, fmtSlot, fetchTutors, toMediaRef } from "@/lib/tutors";

type Form = { id: string | null; name: string; headline: string; spec: string; languages: string; bio: string; photo: string; video: string; listed: boolean; hasAccount: boolean };
const empty: Form = { id: null, name: "", headline: "", spec: "", languages: "Arabic (Native), English", bio: "", photo: "", video: "", listed: true, hasAccount: false };
const PREVIEW_TTL = 60 * 60;

async function upload(bucket: string, folder: string, file: File) {
  const path = `${folder}/${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`;
  const up = await supabase.storage.from(bucket).upload(path, file, { upsert: true, contentType: file.type });
  if (up.error) throw up.error;
  const s = await supabase.storage.from(bucket).createSignedUrl(path, PREVIEW_TTL);
  if (!s.data?.signedUrl) throw new Error("Upload failed");
  return s.data.signedUrl;
}

export default function AdminTutors() {
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [form, setForm] = useState<Form | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [slotFor, setSlotFor] = useState<Tutor | null>(null);
  const [slots, setSlots] = useState<{ id: string; start_at: string }[]>([]);
  const [newTime, setNewTime] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [people, setPeople] = useState<{ id: string; full_name: string | null; phone: string | null }[]>([]);
  const [q, setQ] = useState("");

  const openInvite = async () => {
    setInviteOpen(true); setQ("");
    const { data, error } = await supabase.from("profiles").select("id, full_name, phone").order("full_name").limit(2000);
    if (error) toast.error(error.message);
    setPeople(data || []);
  };
  const invite = async (id: string, name: string) => {
    if (!confirm(`Add ${name} as a tutor? They will get a notification to complete their tutor page.`)) return;
    setBusy(id);
    const { error } = await supabase.rpc("invite_tutor", { _user_id: id });
    setBusy(null);
    if (error) return toast.error(error.message);
    toast.success(`${name} invited — hidden until their page is complete`); setInviteOpen(false); load();
  };
  const incomplete = (t: Tutor) => !t.avatar_url || !t.headline || !t.bio;

  const load = useCallback(async () => {
    const { data, error } = await fetchTutors();
    if (error) toast.error(error.message);
    setTutors((data as Tutor[]) || []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const edit = (t: Tutor) => setForm({
    id: t.id, name: t.full_name || "", headline: t.headline || "", spec: t.specialties || "", languages: t.languages || "",
    bio: t.bio || "", photo: t.avatar_url || "", video: t.video_url || "", listed: t.is_listed !== false, hasAccount: t.has_account !== false,
  });

  const pick = async (kind: "photo" | "video", file?: File) => {
    if (!file || !form) return;
    const isPhoto = kind === "photo";
    if (isPhoto ? !file.type.startsWith("image/") || file.size > 5e6 : !file.type.startsWith("video/") || file.size > 200e6)
      return toast.error(isPhoto ? "Choose an image under 5 MB" : "Choose a video under 200 MB");
    setBusy(kind);
    try {
      const url = await upload(isPhoto ? "tutor-photos" : "tutor-videos", form.id || "new", file);
      setForm((f) => f && { ...f, [kind]: url });
      toast.success(isPhoto ? "Photo uploaded" : "Video uploaded");
    } catch (e) { toast.error((e as Error).message); }
    setBusy(null);
  };

  const save = async () => {
    if (!form || !form.name.trim()) return toast.error("Enter the tutor's name");
    setBusy("save");
    const row = {
      teacher_id: form.id || crypto.randomUUID(), display_name: form.name.trim().slice(0, 100),
      headline: form.headline.trim().slice(0, 120) || null, specialties: form.spec.trim().slice(0, 200) || null,
      languages: form.languages.trim().slice(0, 150) || null, bio: form.bio.trim().slice(0, 1000) || null,
      photo_url: toMediaRef(form.photo) || null, video_url: toMediaRef(form.video.trim()) || null, is_listed: form.listed,
      ...(form.id ? {} : { standalone: true }), updated_at: new Date().toISOString(),
    };
    const { error } = await supabase.from("tutor_profiles" as never).upsert(row as never);
    setBusy(null);
    if (error) return toast.error(error.message);
    toast.success("Tutor saved"); setForm(null); load();
  };

  const remove = async (t: Tutor) => {
    if (t.has_account !== false) {
      if (!confirm(`Hide ${t.full_name} from the tutor page? Their teacher account stays.`)) return;
      const { error } = await supabase.from("tutor_profiles" as never).upsert({ teacher_id: t.id, is_listed: false } as never);
      if (error) return toast.error(error.message);
    } else {
      if (!confirm(`Delete ${t.full_name} permanently?`)) return;
      const { error } = await supabase.from("tutor_profiles" as never).delete().eq("teacher_id", t.id);
      if (error) return toast.error(error.message);
    }
    toast.success("Done"); load();
  };

  const openSlots = async (t: Tutor) => {
    setSlotFor(t);
    const { data } = await supabase.from("tutor_slots" as never).select("id,start_at").eq("teacher_id", t.id).gte("start_at", new Date().toISOString()).order("start_at");
    setSlots((data as { id: string; start_at: string }[]) || []);
  };
  const addSlot = async () => {
    if (!slotFor || !newTime) return;
    const { error } = await supabase.from("tutor_slots" as never).insert({ teacher_id: slotFor.id, start_at: new Date(newTime).toISOString(), price: 0 } as never);
    if (error) return toast.error(error.message);
    setNewTime(""); openSlots(slotFor);
  };
  const delSlot = async (id: string) => {
    const { error } = await supabase.from("tutor_slots" as never).delete().eq("id", id);
    if (error) return toast.error(error.message);
    if (slotFor) openSlots(slotFor);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-serif text-2xl font-bold text-foreground">Tutors</h2>
          <p className="text-sm text-muted-foreground">What students see on the <Link to="/book-tutor" className="underline">Book a Tutor</Link> page.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={openInvite} className="min-h-10"><UserPlus className="h-4 w-4 mr-1" />Choose from users</Button>
          <Button variant="outline" onClick={() => setForm({ ...empty })} className="min-h-10"><Plus className="h-4 w-4 mr-1" />Add without account</Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tutors.map((t) => (
          <article key={t.id} className="rounded-lg border border-border bg-card p-4 space-y-3">
            <div className="flex items-center gap-3">
              <TutorPhoto t={t} className="h-16 w-16 rounded-md" />
              <div className="min-w-0">
                <p className="font-serif text-lg font-bold text-foreground truncate">{t.full_name || "Tutor"}</p>
                <div className="flex flex-wrap gap-1">
                  {t.is_listed === false ? <Badge variant="secondary"><EyeOff className="h-3 w-3 mr-1" />Hidden</Badge> : <Badge><Eye className="h-3 w-3 mr-1" />Shown</Badge>}
                  {t.video_url && <Badge variant="outline">Video</Badge>}
                  {t.has_account === false && <Badge variant="outline">No account</Badge>}
                  {incomplete(t) && <Badge variant="destructive">Profile incomplete</Badge>}
                </div>
              </div>
            </div>
            {t.headline && <p className="text-sm text-muted-foreground line-clamp-2">{t.headline}</p>}
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="flex-1" onClick={() => edit(t)}><Pencil className="h-4 w-4 mr-1" />Edit</Button>
              <Button size="sm" variant="outline" onClick={() => openSlots(t)} aria-label="Free times"><CalendarClock className="h-4 w-4" /></Button>
              <Button size="sm" variant="outline" onClick={() => remove(t)} aria-label="Delete tutor"><Trash2 className="h-4 w-4" /></Button>
            </div>
          </article>
        ))}
      </div>

      <Dialog open={!!form} onOpenChange={(o) => !o && setForm(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle className="font-serif">{form?.id ? "Edit tutor" : "Add tutor"}</DialogTitle></DialogHeader>
          {form && (
            <div className="space-y-3">
              <label className="block text-sm">Name<Input value={form.name} maxLength={100} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <label className="block text-sm">Headline<Input value={form.headline} maxLength={120} placeholder="Patient and goal-focused" onChange={(e) => setForm({ ...form, headline: e.target.value })} /></label>
              <label className="block text-sm">What they teach<Input value={form.spec} maxLength={200} placeholder="General English, IELTS, Kids" onChange={(e) => setForm({ ...form, spec: e.target.value })} /></label>
              <label className="block text-sm">Languages<Input value={form.languages} maxLength={150} onChange={(e) => setForm({ ...form, languages: e.target.value })} /></label>
              <label className="block text-sm">Introduction<Textarea value={form.bio} maxLength={1000} rows={5} onChange={(e) => setForm({ ...form, bio: e.target.value })} /></label>
              <div className="space-y-2">
                <p className="text-sm font-medium">Photo</p>
                {form.photo && <img src={form.photo} alt="Tutor" className="h-24 w-24 rounded-md object-cover" />}
                <Input type="file" accept="image/*" disabled={busy === "photo"} onChange={(e) => pick("photo", e.target.files?.[0])} />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Video (optional)</p>
                {form.video && <TutorVideo t={{ ...(tutors[0] || {}), avatar_url: form.photo || null, video_url: form.video } as Tutor} />}
                <Input type="file" accept="video/*" disabled={busy === "video"} onChange={(e) => pick("video", e.target.files?.[0])} />
                {busy === "video" && <p className="text-sm text-muted-foreground">Uploading video…</p>}
                {form.video && <Button size="sm" variant="ghost" onClick={() => setForm({ ...form, video: "" })}>Remove video</Button>}
              </div>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.listed} onChange={(e) => setForm({ ...form, listed: e.target.checked })} />Show on the tutor page</label>
              <Button className="w-full min-h-11" disabled={!!busy} onClick={save}>Save tutor</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!slotFor} onOpenChange={(o) => !o && setSlotFor(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-serif">Free times · {slotFor?.full_name}</DialogTitle></DialogHeader>
          <div className="flex gap-2 items-end">
            <Input type="datetime-local" value={newTime} onChange={(e) => setNewTime(e.target.value)} />
            <Button onClick={addSlot}>Add</Button>
          </div>
          <ul className="space-y-1">
            {slots.length === 0 && <li className="text-sm text-muted-foreground">No free times yet.</li>}
            {slots.map((s) => (
              <li key={s.id} className="flex items-center justify-between text-sm">{fmtSlot(s.start_at)}
                <Button size="icon" variant="ghost" aria-label="Remove time" onClick={() => delSlot(s.id)}><Trash2 className="h-4 w-4" /></Button></li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle className="font-serif">Choose a user to add as tutor</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">They'll get a notification asking them to add their photo, headline, introduction and free times. They stay hidden from students until you show them.</p>
          <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or phone" className="pl-9" /></div>
          <div className="max-h-80 overflow-y-auto divide-y border">
            {people.filter((p) => !tutors.some((t) => t.id === p.id) && (!q || `${p.full_name ?? ""} ${p.phone ?? ""}`.toLowerCase().includes(q.toLowerCase()))).slice(0, 100).map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-2 px-3 py-2">
                <div className="min-w-0"><p className="truncate font-medium">{p.full_name || "Unnamed user"}</p>{p.phone && <p className="text-xs text-muted-foreground">{p.phone}</p>}</div>
                <Button size="sm" disabled={busy === p.id} onClick={() => invite(p.id, p.full_name || "this user")}>Add</Button>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
