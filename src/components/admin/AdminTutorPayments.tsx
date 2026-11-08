import { fetchTutors } from "@/lib/tutors";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { RefreshCw } from "lucide-react";

type Pkg = {
  id: string; student_id: string; teacher_id: string; classes_total: number; classes_used: number; price: number;
  mode: string; payment_method: string; payment_ref: string; status: string; note: string | null; created_at: string;
};
const METHOD: Record<string, string> = { instapay: "InstaPay", orange_cash: "Orange Cash", vodafone_cash: "Vodafone Cash" };
const FILTERS = ["all", "pending", "confirmed", "cancelled"] as const;

export default function AdminTutorPayments() {
  const [rows, setRows] = useState<Pkg[]>([]);
  const [names, setNames] = useState<Record<string, string>>({});
  const [phones, setPhones] = useState<Record<string, string>>({});
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("pending");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const [p, t] = await Promise.all([
      supabase.from("tutor_packages" as never).select("*").order("created_at", { ascending: false }).limit(1000),
      fetchTutors(),
    ]);
    if (p.error) toast.error(p.error.message);
    const list = ((p.data as Pkg[]) || []);
    const map: Record<string, string> = {};
    ((t.data as { id: string; full_name: string | null }[]) || []).forEach((x) => { map[x.id] = x.full_name || "Tutor"; });
    const ids = [...new Set(list.map((x) => x.student_id))];
    const ph: Record<string, string> = {};
    if (ids.length) {
      const { data } = await supabase.from("profiles").select("id, full_name, phone").in("id", ids);
      (data || []).forEach((x) => { map[x.id] = map[x.id] || x.full_name || "Student"; if (x.phone) ph[x.id] = x.phone; });
    }
    setRows(list); setNames(map); setPhones(ph); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const setStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("tutor_packages" as never).update({ status } as never).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(status === "confirmed" ? "Payment confirmed" : "Package cancelled");
    setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
  };

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) => (filter === "all" || r.status === filter) &&
      (!s || [r.payment_ref, names[r.student_id], names[r.teacher_id], phones[r.student_id]].some((v) => v?.toLowerCase().includes(s))));
  }, [rows, filter, q, names, phones]);
  const count = (f: string) => (f === "all" ? rows.length : rows.filter((r) => r.status === f).length);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-serif text-2xl font-bold">Tutor package payments</h2>
          <p className="text-sm text-muted-foreground">Check each reference against your InstaPay / Orange Cash account, then confirm.</p>
        </div>
        <Button variant="outline" onClick={load} className="min-h-11"><RefreshCw className="h-4 w-4 mr-2" />Refresh</Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Button key={f} size="sm" variant={filter === f ? "default" : "outline"} onClick={() => setFilter(f)} className="capitalize min-h-11">
            {f === "pending" ? "Waiting for check" : f} ({count(f)})
          </Button>
        ))}
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search reference, student, tutor, phone" className="max-w-xs min-h-11" maxLength={100} />
      </div>
      {loading ? <p className="text-muted-foreground">Loading…</p> : shown.length === 0 ? <p className="text-muted-foreground">No payments here.</p> : (
        <div className="overflow-x-auto rounded-lg border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left">
              <tr>{["Date", "Student", "Tutor", "Method", "Reference", "Amount", "Classes", "Status", ""].map((h) => <th key={h} className="p-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id} className="border-t align-top">
                  <td className="p-3 whitespace-nowrap">{new Date(r.created_at).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</td>
                  <td className="p-3">{names[r.student_id] || "Student"}{phones[r.student_id] && <div className="text-xs text-muted-foreground">{phones[r.student_id]}</div>}{r.note && <div className="text-xs text-muted-foreground">“{r.note}”</div>}</td>
                  <td className="p-3">{names[r.teacher_id] || "Tutor"}</td>
                  <td className="p-3">{METHOD[r.payment_method] || r.payment_method}<div className="text-xs text-muted-foreground capitalize">{r.mode === "club" ? "At the club" : "Online"}</div></td>
                  <td className="p-3 font-mono">{r.payment_ref}</td>
                  <td className="p-3 whitespace-nowrap">{Number(r.price).toLocaleString()} EGP</td>
                  <td className="p-3">{r.classes_used}/{r.classes_total}</td>
                  <td className="p-3"><Badge variant={r.status === "confirmed" ? "default" : r.status === "cancelled" ? "outline" : "secondary"}>{r.status === "pending" ? "Waiting" : r.status}</Badge></td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      {r.status !== "confirmed" && <Button size="sm" onClick={() => setStatus(r.id, "confirmed")}>Confirm</Button>}
                      {r.status !== "cancelled" && <Button size="sm" variant="outline" onClick={() => setStatus(r.id, "cancelled")}>Cancel</Button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
