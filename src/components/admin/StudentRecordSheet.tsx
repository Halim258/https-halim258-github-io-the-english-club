import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, TrendingUp } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

const d = (s?: string | null) => (s ? new Date(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—");

export default function StudentRecordSheet({ studentId, onClose }: { studentId: string | null; onClose: () => void }) {
  const [s, setS] = useState<any>(null);
  const [receipts, setReceipts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!studentId) return;
    setLoading(true); setS(null); setReceipts([]);
    (async () => {
      const { data: st } = await supabase.from("school_students").select("*, school_groups(name, level, days, start_time)").eq("id", studentId).maybeSingle();
      const filter = [`student_record_id.eq.${studentId}`, st?.user_id && `user_id.eq.${st.user_id}`, st?.student_id_legacy && `student_id_legacy.eq.${st.student_id_legacy}`].filter(Boolean).join(",");
      const { data: rc } = await supabase.from("school_receipts").select("id, receipt_number, item_label, paid_fees, fees, remaining_fees, status, created_at, given_by_name").or(filter).order("created_at", { ascending: false });
      setS(st); setReceipts(rc || []); setLoading(false);
    })();
  }, [studentId]);

  const g = s?.school_groups;
  const expires = s?.access_expires_at ? new Date(s.access_expires_at) : null;
  const rows: [string, any][] = s ? [
    ["Student number", s.student_number],
    ["Phone", s.phone_number],
    ["WhatsApp", s.whatsapp],
    ["Email", s.email],
    ["Status", s.status],
    ["Group", g ? [g.name || g.level, g.days, g.start_time].filter(Boolean).join(" · ") : "No group"],
    ["Website access", expires ? (expires > new Date() ? `Until ${d(s.access_expires_at)}` : `Ended ${d(s.access_expires_at)}`) : "Not set"],
    ["Website account", s.user_id ? "Linked" : "Not linked"],
    ["Placement result", s.placement_test_result],
    ["Joined", d(s.reservation_date || s.created_at)],
    ["Birth date", s.birth_date ? d(s.birth_date) : null],
    ["Address", s.address],
    ["Heard about us", s.access_method],
    ["Preferred time", s.preferred_time],
    ["Interests", [s.preferred_activity, s.other_interests].filter(Boolean).join(", ")],
    ["Notes", s.notes],
  ] : [];
  const paid = receipts.filter((r) => r.status !== "faulty").reduce((a, r) => a + Number(r.paid_fees || 0), 0);
  const left = receipts.filter((r) => r.status !== "faulty").reduce((a, r) => a + Number(r.remaining_fees || 0), 0);

  return (
    <Sheet open={!!studentId} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader className="pb-4 border-b">
          <SheetTitle className="text-lg">{s?.name || "Student"}</SheetTitle>
        </SheetHeader>
        {loading || !s ? (
          <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
        ) : (
          <div className="mt-4 space-y-5">
            {s.user_id && (
              <Button asChild className="w-full gap-2"><Link to={`/admin/students/${s.user_id}/progress`}><TrendingUp className="h-4 w-4" /> Open study progress</Link></Button>
            )}
            <div>
              {rows.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5 border-b border-border/50 text-sm">
                  <span className="text-muted-foreground shrink-0">{k}</span>
                  <span className={`text-right ${v ? "font-medium" : "text-muted-foreground"}`}>{v || "—"}</span>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-2">Receipts ({receipts.length}) · paid {paid.toLocaleString()} EGP{left > 0 ? ` · ${left.toLocaleString()} left` : ""}</h3>
              {receipts.length === 0 ? <p className="text-xs text-muted-foreground">No receipts.</p> : receipts.map((r) => (
                <div key={r.id} className="flex justify-between gap-2 py-2 border-b border-border/50 text-xs">
                  <span>#{r.receipt_number} · {r.item_label || "Receipt"}{r.status === "faulty" ? " · faulty" : ""}<br /><span className="text-muted-foreground">{d(r.created_at)}{r.given_by_name ? ` · by ${r.given_by_name}` : ""}</span></span>
                  <span className="font-medium text-right">{Number(r.paid_fees || 0).toLocaleString()} EGP{Number(r.remaining_fees) > 0 && <><br /><span className="text-destructive">{r.remaining_fees} left</span></>}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
