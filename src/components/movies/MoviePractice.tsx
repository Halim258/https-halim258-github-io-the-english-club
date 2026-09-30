import { useMemo, useState } from "react";
import { Check, X, RotateCcw, Trophy, Volume2 } from "lucide-react";
import type { MovieStudy } from "@/data/movie-study";

type Q = {
  prompt: string;
  answer: string;
  kind: string;
  mode: "choice" | "order" | "type";
  options?: string[];
  tiles?: string[];
  speak?: string;
};

function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const esc = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]/g, "").replace(/\s+/g, " ").trim();

function speak(text: string) {
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch { /* ignore */ }
}

function falsify(s: string, words: string[], seed: number): string | null {
  const swaps: [RegExp, string][] = [
    [/\bis\b/, "is not"], [/\bare\b/, "are not"], [/\bwas\b/, "was not"], [/\bwere\b/, "were not"],
    [/\bcan\b/, "cannot"], [/\balways\b/, "never"], [/\bnever\b/, "always"], [/\bmany\b/, "very few"],
    [/\bold\b/, "young"], [/\byoung\b/, "old"], [/\bhappy\b/, "sad"], [/\bgood\b/, "bad"],
  ];
  for (const [re, rep] of shuffle(swaps, seed)) if (re.test(s)) return s.replace(re, rep);
  const w = words.find((x) => new RegExp(`\\b${esc(x)}\\b`, "i").test(s));
  const other = words.find((x) => x !== w);
  if (w && other) return s.replace(new RegExp(`\\b${esc(w)}\\b`, "i"), other);
  return null;
}

function buildQuestions(study: MovieStudy, seed: number): Q[] {
  const words = study.vocab.map((v) => v.word);
  const meanings = study.vocab.map((v) => v.meaning);
  const qs: Q[] = [];
  study.vocab.forEach((v, i) => {
    const others = shuffle(words.filter((w) => w !== v.word), seed + i).slice(0, 3);
    const otherM = shuffle(meanings.filter((m) => m !== v.meaning), seed + i * 3).slice(0, 3);
    qs.push({ mode: "choice", kind: "Meaning", prompt: `Which word means: "${v.meaning}"?`, options: shuffle([v.word, ...others], seed + i * 7), answer: v.word });
    qs.push({ mode: "choice", kind: "Word → meaning", prompt: `What does "${v.word}" mean?`, options: shuffle([v.meaning, ...otherM], seed + i * 11), answer: v.meaning });
    qs.push({ mode: "choice", kind: "Listen and choose", prompt: "Tap the speaker, then choose the word you hear.", speak: v.word, options: shuffle([v.word, ...others], seed + i * 17), answer: v.word });
    const re = new RegExp(`\\b${esc(v.word)}\\w*`, "i");
    if (re.test(v.example)) {
      qs.push({ mode: "choice", kind: "Fill the gap", prompt: v.example.replace(re, "_____"), options: shuffle([v.word, ...others], seed + i * 13), answer: v.word });
      const m = v.example.match(re)!;
      qs.push({ mode: "type", kind: "Spell it", prompt: v.example.replace(re, "_____") + `  (hint: ${m[0][0]}…)`, answer: m[0] });
    }
    const toks = v.example.replace(/[.!?]$/, "").split(/\s+/);
    if (toks.length >= 4 && toks.length <= 12) {
      qs.push({ mode: "order", kind: "Put the words in order", prompt: "Tap the words to build the sentence.", tiles: shuffle(toks, seed + i * 19), answer: toks.join(" ") });
    }
  });
  const sentences = study.reading.join(" ").split(/(?<=[.!?])\s+/).filter((s) => s.length > 30 && s.length < 160);
  shuffle(sentences, seed).slice(0, 6).forEach((s, i) => {
    const f = i % 2 === 1 ? falsify(s, words, seed + i) : null;
    qs.push({ mode: "choice", kind: "True or false (reading)", prompt: f ?? s, options: ["True", "False"], answer: f ? "False" : "True" });
  });
  return shuffle(qs, seed + 3).slice(0, 18);
}

export default function MoviePractice({ study, movieId }: { study: MovieStudy; movieId: string }) {
  const [round, setRound] = useState(1);
  const seed = useMemo(() => movieId.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + round * 31, [movieId, round]);
  const questions = useMemo(() => buildQuestions(study, seed), [study, seed]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [built, setBuilt] = useState<number[]>([]);
  const [typed, setTyped] = useState("");

  const done = idx >= questions.length;
  const q = questions[idx];
  const correct = picked !== null && q && norm(picked) === norm(q.answer);

  const submit = (val: string) => {
    if (picked !== null) return;
    setPicked(val);
    if (norm(val) === norm(q.answer)) setScore((s) => s + 1);
  };
  const next = () => { setPicked(null); setBuilt([]); setTyped(""); setIdx((i) => i + 1); };
  const restart = () => { setRound((r) => r + 1); setIdx(0); setScore(0); setPicked(null); setBuilt([]); setTyped(""); };

  return (
    <div className="p-4 md:p-6 border-t border-border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs uppercase tracking-widest text-primary font-semibold">Practice · Check your words</h3>
        {!done && <span className="text-xs text-muted-foreground">{idx + 1} / {questions.length} · Score {score}</span>}
      </div>
      {!done && (
        <div className="h-1.5 bg-muted mb-4 overflow-hidden">
          <div className="h-full bg-primary transition-all" style={{ width: `${(idx / questions.length) * 100}%` }} />
        </div>
      )}

      {done ? (
        <div className="text-center py-6">
          <Trophy className="h-10 w-10 mx-auto text-primary mb-2" />
          <p className="font-display font-bold text-xl">{score} / {questions.length}</p>
          <p className="text-sm text-muted-foreground mb-4">
            {score === questions.length ? "Perfect! You are ready to watch." : score >= questions.length * 0.7 ? "Great work — now enjoy the film." : "Read the words again and try once more."}
          </p>
          <button onClick={restart} className="inline-flex items-center gap-2 h-11 px-5 border border-border hover:bg-muted font-medium">
            <RotateCcw className="h-4 w-4" /> Try again
          </button>
        </div>
      ) : (
        <div key={idx} className="animate-fade-in">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">{q.kind}</p>
          <div className="flex items-start gap-3 mb-4">
            {q.speak && (
              <button onClick={() => speak(q.speak!)} aria-label="Listen" className="h-11 w-11 shrink-0 rounded-full border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground">
                <Volume2 className="h-5 w-5" />
              </button>
            )}
            <p className="font-display text-lg">{q.prompt}</p>
          </div>

          {q.mode === "choice" && (
            <div className="grid sm:grid-cols-2 gap-2">
              {q.options!.map((opt, i) => {
                const isAnswer = opt === q.answer;
                const isPicked = opt === picked;
                const state = picked === null ? "border-border hover:border-primary hover:bg-muted" : isAnswer ? "border-green-600 bg-green-600/10" : isPicked ? "border-destructive bg-destructive/10" : "border-border opacity-60";
                return (
                  <button key={opt} onClick={() => submit(opt)} className={`min-h-[48px] text-left px-4 py-2 border-2 transition-all active:scale-[0.98] flex items-center gap-3 ${state}`}>
                    <span className="text-xs font-bold text-muted-foreground">{String.fromCharCode(65 + i)}</span>
                    <span className="flex-1">{opt}</span>
                    {picked !== null && isAnswer && <Check className="h-4 w-4 text-green-600" />}
                    {picked !== null && isPicked && !isAnswer && <X className="h-4 w-4 text-destructive" />}
                  </button>
                );
              })}
            </div>
          )}

          {q.mode === "order" && (
            <div>
              <div className="min-h-[56px] border-2 border-dashed border-border p-2 flex flex-wrap gap-2 mb-3">
                {built.map((ti, k) => (
                  <button key={k} disabled={picked !== null} onClick={() => setBuilt((b) => b.filter((_, j) => j !== k))} className="px-3 py-2 bg-primary text-primary-foreground text-sm">
                    {q.tiles![ti]}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {q.tiles!.map((t, ti) => !built.includes(ti) && (
                  <button key={ti} disabled={picked !== null} onClick={() => setBuilt((b) => [...b, ti])} className="px-3 py-2 border-2 border-border hover:border-primary text-sm min-h-[44px]">
                    {t}
                  </button>
                ))}
              </div>
              {picked === null && (
                <button disabled={built.length !== q.tiles!.length} onClick={() => submit(built.map((i) => q.tiles![i]).join(" "))} className="mt-4 h-11 px-6 bg-primary text-primary-foreground font-semibold disabled:opacity-40">
                  Check
                </button>
              )}
            </div>
          )}

          {q.mode === "type" && (
            <form onSubmit={(e) => { e.preventDefault(); if (typed.trim()) submit(typed); }} className="flex gap-2">
              <input value={typed} onChange={(e) => setTyped(e.target.value)} disabled={picked !== null} autoCapitalize="off" autoCorrect="off" placeholder="Type the missing word" className="flex-1 h-12 px-4 border-2 border-border bg-background focus:border-primary outline-none" />
              {picked === null && <button type="submit" className="h-12 px-6 bg-primary text-primary-foreground font-semibold">Check</button>}
            </form>
          )}

          {picked !== null && (
            <div className="mt-4 flex items-center justify-between gap-3 animate-fade-in">
              <p className={`text-sm font-medium ${correct ? "text-green-700" : "text-destructive"}`}>
                {correct ? "Correct!" : `The answer is "${q.answer}".`}
              </p>
              <button onClick={next} className="h-11 px-6 bg-primary text-primary-foreground font-semibold hover:opacity-90">
                {idx + 1 === questions.length ? "See score" : "Next"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
