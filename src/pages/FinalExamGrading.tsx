import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ClipboardCheck, Loader2, Search, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { PASS_MARK } from "@/lib/level-exams";

type Row = { id: string; user_id: string; student_name: string; level_id: string; score: number; total_questions: number; passed: boolean; teacher_note: string | null; teacher_score: number | null; completed_at: string };

const levelOf = (id: string) => id.replace(/-final$/, "").toUpperCase();

export default function FinalExamGrading() {
  const { role } = useAuth();
  const { toast } = useToast();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"waiting" | "graded" | "online">("waiting");
  const [search, setSearch] = useState("");
  const [grades, setGrades] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);

  useEffect(() => {
    supabase.rpc("get_teacher_level_assessments").then(({ data, error }) => {
      if (error) toast({ title: "Could not load exams", description: error.message, variant: "destructive" });
      setRows(((data as Row[]) || []).filter((r) => r.level_id.endsWith("-final")));
      setLoading(false);
    });
  }, [toast]);

  const groups = useMemo(() => ({
    waiting: rows.filter((r) => r.passed && r.teacher_score == null),
    graded: rows.filter((r) => r.teacher_score != null),
    online: rows.filter((r) => !r.passed),
  }), [rows]);
  const list = groups[tab].filter((r) => !search.trim() || `${r.student_name} ${r.level_id}`.toLowerCase().includes(search.trim().toLowerCase()));

  const save = async (r: Row) => {
    const raw = grades[r.id] ?? "";
    const g = Number(raw);
    if (raw === "" || !Number.isFinite(g) || g < 0 || g > 100) { toast({ title: "Enter a grade from 0 to 100", variant: "destructive" }); return; }
    setSaving(r.id);
    const { error } = await supabase.rpc("grade_final_exam", { _result_id: r.id, _teacher_score: Math.round(g), _note: notes[r.id] || null });
    setSaving(null);
    if (error) { toast({ title: "Could not save the grade", description: error.message, variant: "destructive" }); return; }
    setRows((cur) => cur.map((x) => x.id === r.id ? { ...x, teacher_score: Math.round(g), teacher_note: notes[r.id] || null } : x));
    setEditing(null);
    toast({ title: g >= PASS_MARK ? "Passed — certificate unlocked" : "Grade saved — below 60%", description: `${r.student_name} · ${levelOf(r.level_id)} · ${Math.round(g)}%` });
  };

  const web = (r: Row) => Math.round((r.score / r.total_questions) * 100);

  return (
    <main className="container mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <Link to={role === "admin" ? "/admin" : "/teacher-dashboard"} className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to dashboard
      </Link>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-destructive">Final exams · Part 2</p>
      <h1 className="mt-1 font-serif text-3xl font-bold">Teacher grading</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Students below passed the website part of their final exam. After you finish part 2 with them, enter their grade. {PASS_MARK}% or more passes the level and unlocks their certificate.</p>

      <div className="mt-6 grid grid-cols-3 gap-2">
        {([["waiting", "Waiting for grade"], ["graded", "Graded"], ["online", "Not passed online yet"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`border p-3 text-left transition-colors ${tab === k ? "border-foreground bg-foreground text-background" : "bg-card hover:bg-muted/40"}`}>
            <p className="font-serif text-2xl font-bold">{groups[k].length}</p>
            <p className="text-[11px] font-semibold uppercase tracking-wider opacity-80">{l}</p>
          </button>
        ))}
      </div>

      <div className="relative mt-4"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" placeholder="Search student or level" value={search} onChange={(e) => setSearch(e.target.value)} /></div>

      <section className="mt-4 space-y-3">
        {loading ? <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
          : list.length === 0 ? <div className="border bg-card p-8 text-center text-sm text-muted-foreground">Nothing here right now.</div>
          : list.map((r) => {
            const pass = r.teacher_score != null && r.teacher_score >= PASS_MARK;
            const showForm = tab === "waiting" || editing === r.id;
            return (
              <div key={r.id} className={`border border-l-4 bg-card p-4 ${tab === "graded" ? (pass ? "border-l-emerald-600" : "border-l-destructive") : "border-l-primary"}`}>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-serif text-lg font-bold">{r.student_name}</p>
                    <p className="text-xs text-muted-foreground">Level {levelOf(r.level_id)} · website {web(r)}% ({r.score}/{r.total_questions}) · {new Date(r.completed_at).toLocaleDateString("en-GB")}</p>
                    {r.teacher_note && <p className="mt-1 text-xs italic text-muted-foreground">“{r.teacher_note}”</p>}
                  </div>
                  {tab === "graded" && (
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${pass ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-destructive/10 text-destructive"}`}>
                        {pass ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />} Teacher {r.teacher_score}% · {pass ? "Certified" : "Not passed"}
                      </span>
                      {editing !== r.id && <Button size="sm" variant="outline" onClick={() => { setEditing(r.id); setGrades((c) => ({ ...c, [r.id]: String(r.teacher_score) })); setNotes((c) => ({ ...c, [r.id]: r.teacher_note || "" })); }}>Change</Button>}
                    </div>
                  )}
                  {tab === "online" && <span className="text-xs font-semibold text-muted-foreground">Needs {PASS_MARK}% online first</span>}
                </div>
                {showForm && tab !== "online" && (
                  <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                    <Input type="number" min={0} max={100} inputMode="numeric" className="sm:w-28" placeholder="Grade %" value={grades[r.id] || ""} onChange={(e) => setGrades((c) => ({ ...c, [r.id]: e.target.value }))} />
                    <Input placeholder="Note for the student (optional)" value={notes[r.id] || ""} onChange={(e) => setNotes((c) => ({ ...c, [r.id]: e.target.value }))} />
                    <Button onClick={() => void save(r)} disabled={saving === r.id} className="shrink-0 gap-2">{saving === r.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <ClipboardCheck className="h-4 w-4" />}Save grade</Button>
                  </div>
                )}
              </div>
            );
          })}
      </section>
    </main>
  );
}
