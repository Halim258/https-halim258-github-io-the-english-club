import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Loader2, Mail, Phone, Trash2, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import type { Database } from "@/integrations/supabase/types";

type App = Database["public"]["Tables"]["teacher_applications"]["Row"];
const STATUSES = ["new", "contacted", "accepted", "rejected"] as const;
const MODE: Record<string, string> = { in_person: "In the club", online: "Online", both: "Club & online" };

export default function AdminTeacherApplications() {
  const [rows, setRows] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [q, setQ] = useState("");

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("teacher_applications").select("*").order("created_at", { ascending: false });
    if (error) toast.error("Could not load applications");
    setRows(data ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const setStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("teacher_applications").update({ status, updated_at: new Date().toISOString() }).eq("id", id);
    if (error) return toast.error("Could not update");
    setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
  };
  const remove = async (id: string) => {
    if (!confirm("Delete this application?")) return;
    const { error } = await supabase.from("teacher_applications").delete().eq("id", id);
    if (error) return toast.error("Could not delete");
    setRows((r) => r.filter((x) => x.id !== id));
  };

  const shown = rows.filter((r) => (filter === "all" || r.status === filter) &&
    (!q || `${r.full_name} ${r.phone} ${r.email} ${r.subjects}`.toLowerCase().includes(q.toLowerCase())));
  const wa = (p: string) => `https://wa.me/${p.replace(/\D/g, "").replace(/^0/, "20")}`;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-2xl">Teacher Applications</h2>
        <p className="text-sm text-muted-foreground">People who applied through the website form.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {["all", ...STATUSES].map((s) => (
          <Button key={s} size="sm" variant={filter === s ? "default" : "outline"} onClick={() => setFilter(s)} className="capitalize">
            {s} ({s === "all" ? rows.length : rows.filter((r) => r.status === s).length})
          </Button>
        ))}
        <Input placeholder="Search name, phone, subject…" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs h-9" />
      </div>
      {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : shown.length === 0 ? (
        <p className="text-muted-foreground py-8 text-center">No applications yet.</p>
      ) : (
        <div className="grid gap-3">
          {shown.map((r) => (
            <div key={r.id} className="rounded-md border border-border bg-card p-4 space-y-2">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg">{r.full_name}</h3>
                  <p className="text-sm text-muted-foreground">{r.subjects} · {r.experience_years} yrs · {MODE[r.teaching_mode]} · {new Date(r.created_at).toLocaleDateString()}</p>
                </div>
                <Badge variant={r.status === "new" ? "destructive" : "secondary"} className="capitalize">{r.status}</Badge>
              </div>
              <div className="flex flex-wrap gap-3 text-sm">
                <a href={wa(r.phone)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline"><Phone className="h-3.5 w-3.5" />{r.phone}</a>
                <a href={`mailto:${r.email}`} className="inline-flex items-center gap-1 underline"><Mail className="h-3.5 w-3.5" />{r.email}</a>
                {r.cv_link && <a href={r.cv_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline"><ExternalLink className="h-3.5 w-3.5" />CV / video</a>}
              </div>
              {r.availability && <p className="text-sm"><b>Availability:</b> {r.availability}</p>}
              {r.qualifications && <p className="text-sm whitespace-pre-line"><b>Qualifications:</b> {r.qualifications}</p>}
              {r.about && <p className="text-sm whitespace-pre-line text-muted-foreground">{r.about}</p>}
              <div className="flex flex-wrap gap-2 pt-1">
                {STATUSES.filter((s) => s !== r.status).map((s) => (
                  <Button key={s} size="sm" variant="outline" className="capitalize" onClick={() => setStatus(r.id, s)}>Mark {s}</Button>
                ))}
                <Button size="sm" variant="ghost" onClick={() => remove(r.id)} aria-label="Delete"><Trash2 className="h-4 w-4" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
