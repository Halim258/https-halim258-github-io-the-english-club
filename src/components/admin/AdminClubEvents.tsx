import { useEffect, useState } from "react";
import { CalendarDays, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ClubEvent, formatScheduleTime } from "@/lib/club-schedule";

const emptyForm = {
  title_en: "", title_ar: "", description_en: "", description_ar: "",
  event_date: "", start_time: "", end_time: "", published: true,
};

export default function AdminClubEvents() {
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const { toast } = useToast();

  const load = async () => {
    const { data, error } = await supabase.from("club_events").select("*").order("event_date", { ascending: false }).order("start_time");
    if (error) toast({ title: "Could not load events", description: error.message, variant: "destructive" });
    else setEvents((data as ClubEvent[] | null) || []);
  };

  useEffect(() => { load(); }, []);

  const startAdd = () => { setEditingId(null); setForm(emptyForm); setOpen(true); };
  const startEdit = (event: ClubEvent) => {
    setEditingId(event.id);
    setForm({
      title_en: event.title_en, title_ar: event.title_ar,
      description_en: event.description_en || "", description_ar: event.description_ar || "",
      event_date: event.event_date, start_time: event.start_time?.slice(0, 5) || "",
      end_time: event.end_time?.slice(0, 5) || "", published: event.published,
    });
    setOpen(true);
  };

  const save = async () => {
    if (!form.title_en.trim() || !form.title_ar.trim() || !form.event_date) {
      toast({ title: "English title, Arabic title, and date are required", variant: "destructive" });
      return;
    }
    setSaving(true);
    const payload = {
      ...form,
      title_en: form.title_en.trim(), title_ar: form.title_ar.trim(),
      description_en: form.description_en.trim() || null, description_ar: form.description_ar.trim() || null,
      start_time: form.start_time || null, end_time: form.end_time || null,
    };
    const result = editingId
      ? await supabase.from("club_events").update(payload).eq("id", editingId)
      : await supabase.from("club_events").insert(payload);
    setSaving(false);
    if (result.error) toast({ title: "Could not save event", description: result.error.message, variant: "destructive" });
    else { toast({ title: editingId ? "Event updated" : "Event added" }); setOpen(false); setForm(emptyForm); await load(); }
  };

  const remove = async (event: ClubEvent) => {
    if (!window.confirm(`Delete ${event.title_en}?`)) return;
    const { error } = await supabase.from("club_events").delete().eq("id", event.id);
    if (error) toast({ title: "Could not delete event", description: error.message, variant: "destructive" });
    else { toast({ title: "Event deleted" }); await load(); }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <h2 className="flex items-center gap-2 text-xl"><CalendarDays className="h-5 w-5 text-primary" /> Club Events</h2>
          <p className="mt-1 text-sm text-muted-foreground">Special events appear beside group classes on the public monthly schedule.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button onClick={startAdd}><Plus /> Add event</Button></DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
            <DialogHeader><DialogTitle>{editingId ? "Edit event" : "Add event"}</DialogTitle></DialogHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label>English title *</Label><Input value={form.title_en} onChange={(e) => setForm({ ...form, title_en: e.target.value })} /></div>
              <div dir="rtl"><Label>العنوان بالعربية *</Label><Input value={form.title_ar} onChange={(e) => setForm({ ...form, title_ar: e.target.value })} /></div>
              <div><Label>English description</Label><Textarea value={form.description_en} onChange={(e) => setForm({ ...form, description_en: e.target.value })} /></div>
              <div dir="rtl"><Label>الوصف بالعربية</Label><Textarea value={form.description_ar} onChange={(e) => setForm({ ...form, description_ar: e.target.value })} /></div>
              <div><Label>Date *</Label><Input type="date" value={form.event_date} onChange={(e) => setForm({ ...form, event_date: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Starts</Label><Input type="time" value={form.start_time} onChange={(e) => setForm({ ...form, start_time: e.target.value })} /></div>
                <div><Label>Ends</Label><Input type="time" value={form.end_time} onChange={(e) => setForm({ ...form, end_time: e.target.value })} /></div>
              </div>
              <label className="flex min-h-11 items-center gap-2 text-sm font-medium">
                <input type="checkbox" className="h-4 w-4 accent-primary" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} /> Show publicly
              </label>
            </div>
            <Button className="w-full" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save event"}</Button>
          </DialogContent>
        </Dialog>
      </div>

      <div className="divide-y divide-border border border-border bg-card">
        {events.map((event) => (
          <div key={event.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="font-semibold">{event.title_en} <span className="font-normal text-muted-foreground">·</span> <span dir="rtl">{event.title_ar}</span></p>
              <p className="mt-1 text-xs text-muted-foreground">{new Date(`${event.event_date}T12:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} · {formatScheduleTime(event.start_time, event.end_time)} {!event.published && "· Hidden"}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => startEdit(event)}><Pencil /> Edit</Button>
              <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => remove(event)} aria-label={`Delete ${event.title_en}`}><Trash2 /></Button>
            </div>
          </div>
        ))}
        {events.length === 0 && <p className="p-8 text-center text-sm text-muted-foreground">No special events yet.</p>}
      </div>
    </div>
  );
}