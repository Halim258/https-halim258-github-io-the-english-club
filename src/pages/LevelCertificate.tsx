import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Download, Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { PASS_MARK } from "@/lib/level-exams";
import { generateLevelCertificate } from "@/lib/generate-level-certificate";

const LEVEL_NAMES: Record<string, string> = { a1: "Beginner", a2: "Elementary", b1: "Intermediate", b2: "Upper-Intermediate", c1: "Advanced", c2: "Proficiency" };
const LANGS: Record<string, string> = { it: "Italian", de: "German", es: "Spanish" };

type Row = { id: string; score: number; total_questions: number; passed: boolean; teacher_score: number | null; updated_at: string };

export default function LevelCertificate() {
  const { levelId = "" } = useParams();
  const { user } = useAuth();
  const [row, setRow] = useState<Row | null>(null);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      supabase.from("level_assessment_results").select("id, score, total_questions, passed, teacher_score, updated_at").eq("user_id", user.id).eq("level_id", `${levelId}-final`).maybeSingle(),
      supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
    ]).then(([r, p]) => {
      setRow((r.data as Row) || null);
      setName(p.data?.full_name || (user.user_metadata?.full_name as string) || user.email || "Student");
      setLoading(false);
    });
  }, [user, levelId]);

  const [lang, base] = levelId.includes("-") ? levelId.split("-") : ["", levelId];
  const code = base.toUpperCase();
  const levelName = `${LANGS[lang] ? LANGS[lang] + " " : ""}${LEVEL_NAMES[base] || ""}`.trim();
  const web = row ? Math.round((row.score / row.total_questions) * 100) : 0;
  const ok = row && row.passed && (row.teacher_score ?? 0) >= PASS_MARK;
  const date = row ? new Date(row.updated_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
  const certNo = row ? `EC-${code}-${row.id.slice(0, 8).toUpperCase()}` : "";

  return (
    <main className="container mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <Link to={`/courses/${levelId}`} className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to {levelId.toUpperCase()}
      </Link>
      {loading ? <div className="flex justify-center py-20"><Loader2 className="h-7 w-7 animate-spin text-primary" /></div> : !ok ? (
        <section className="border bg-card p-10 text-center">
          <Lock className="mx-auto h-8 w-8 text-muted-foreground" />
          <h1 className="mt-3 font-serif text-2xl font-bold">Certificate not ready yet</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {!row ? "Take the final exam first." : !row.passed ? `You need ${PASS_MARK}% in the website part of the final exam.` : row.teacher_score == null ? "You passed the website part. Your teacher will enter your grade after part 2." : `Your teacher grade is ${row.teacher_score}%. You need ${PASS_MARK}% — speak to your teacher.`}
          </p>
          <Button asChild className="mt-5"><Link to={`/courses/${levelId}`}>Back to the course</Link></Button>
        </section>
      ) : (
        <>
          <section className="relative border-[6px] border-double border-foreground bg-background p-6 text-center shadow-soft sm:p-12">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-destructive" />
            <span aria-hidden className="pointer-events-none absolute inset-0 flex select-none items-center justify-center font-serif text-[11rem] font-bold leading-none text-muted/60 sm:text-[16rem]">{code}</span>
            <div className="absolute top-10 right-8 hidden h-24 w-24 rotate-[-8deg] flex-col items-center justify-center rounded-full bg-destructive text-background shadow-lg ring-4 ring-background ring-offset-2 ring-offset-destructive sm:flex">
              <span className="text-[8px] font-bold tracking-[0.2em]">CERTIFIED</span>
              <span className="font-serif text-2xl font-bold leading-none">{code}</span>
              <span className="text-[8px] font-bold tracking-[0.2em]">EST. 2019</span>
            </div>
            <div className="relative">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-foreground">The English Club · Alexandria</p>
            <h1 className="mt-4 font-serif text-3xl font-bold sm:text-5xl">Certificate of Achievement</h1>
            <div className="mx-auto mt-3 h-px w-40 bg-destructive" />
            <p className="mt-6 text-sm text-muted-foreground">This is to certify that</p>
            <p className="mt-2 font-serif text-3xl font-bold italic text-destructive sm:text-4xl">{name}</p>
            <p className="mt-4 text-sm text-muted-foreground">has successfully completed and passed the final examination of</p>
            <div className="mx-auto mt-4 inline-block bg-foreground px-8 py-3 font-serif text-xl font-bold text-background">Level {code}{levelName ? ` — ${levelName}` : ""}</div>
            <p className="mt-2 text-[11px] text-muted-foreground">Common European Framework of Reference for Languages (CEFR)</p>
            <div className="mx-auto mt-6 grid max-w-lg grid-cols-3 gap-2">
              {[["Written (online)", `${web}%`], ["Oral (teacher)", `${row!.teacher_score}%`], ["Pass mark", `${PASS_MARK}%`]].map(([l, v]) => (
                <div key={l} className="border p-2"><p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">{l}</p><p className="font-serif text-xl font-bold">{v}</p></div>
              ))}
            </div>
            <div className="mt-8 flex items-end justify-between gap-4 text-xs text-muted-foreground">
              <div className="w-32 border-t border-foreground pt-1">Date: {date}</div>
              <div className="text-[10px]">Certificate No. {certNo}</div>
              <div className="w-32 border-t border-foreground pt-1">Academic Director</div>
            </div>
            </div>
          </section>
          <div className="mt-5 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
            <Button className="gap-2" onClick={() => generateLevelCertificate({ studentName: name, levelCode: code, levelName: levelName || code, websiteScore: web, teacherScore: row!.teacher_score!, date, certificateNo: certNo })}>
              <Download className="h-4 w-4" /> Download PDF certificate
            </Button>
            <Button variant="outline" onClick={() => window.print()}>Print</Button>
          </div>
        </>
      )}
    </main>
  );
}
