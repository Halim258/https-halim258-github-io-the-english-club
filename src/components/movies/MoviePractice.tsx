import { useMemo, useState } from "react";
import { Check, X, RotateCcw, Trophy } from "lucide-react";
import type { MovieStudy } from "@/data/movie-study";

type Q = { prompt: string; options: string[]; answer: string; kind: string };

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

function buildQuestions(study: MovieStudy, seed: number): Q[] {
  const words = study.vocab.map((v) => v.word);
  const qs: Q[] = [];
  study.vocab.forEach((v, i) => {
    const others = shuffle(words.filter((w) => w !== v.word), seed + i).slice(0, 3);
    qs.push({ kind: "Meaning", prompt: `Which word means: "${v.meaning}"?`, options: shuffle([v.word, ...others], seed + i * 7), answer: v.word });
    const re = new RegExp(`\\b${v.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\w*`, "i");
    if (re.test(v.example)) {
      qs.push({ kind: "Fill the gap", prompt: v.example.replace(re, "_____"), options: shuffle([v.word, ...others], seed + i * 13), answer: v.word });
    }
  });
  // True / false about the reading
  const sentences = study.reading.join(" ").split(/(?<=[.!?])\s+/).filter((s) => s.length > 30 && s.length < 160);
  shuffle(sentences, seed).slice(0, 3).forEach((s) => qs.push({ kind: "True or false (reading)", prompt: s, options: ["True", "False"], answer: "True" }));
  return shuffle(qs, seed + 3).slice(0, 10);
}

export default function MoviePractice({ study, movieId }: { study: MovieStudy; movieId: string }) {
  const [round, setRound] = useState(1);
  const seed = useMemo(() => movieId.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + round * 31, [movieId, round]);
  const questions = useMemo(() => buildQuestions(study, seed), [study, seed]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const done = idx >= questions.length;
  const q = questions[idx];

  const choose = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === q.answer) setScore((s) => s + 1);
  };
  const next = () => { setPicked(null); setIdx((i) => i + 1); };
  const restart = () => { setRound((r) => r + 1); setIdx(0); setScore(0); setPicked(null); };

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
          <p className="font-display text-lg mb-4">{q.prompt}</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {q.options.map((opt, i) => {
              const isAnswer = opt === q.answer;
              const isPicked = opt === picked;
              const state = !picked ? "border-border hover:border-primary hover:bg-muted" : isAnswer ? "border-green-600 bg-green-600/10" : isPicked ? "border-destructive bg-destructive/10" : "border-border opacity-60";
              return (
                <button key={opt} onClick={() => choose(opt)} className={`min-h-[48px] text-left px-4 py-2 border-2 transition-all active:scale-[0.98] flex items-center gap-3 ${state}`}>
                  <span className="text-xs font-bold text-muted-foreground">{String.fromCharCode(65 + i)}</span>
                  <span className="flex-1">{opt}</span>
                  {picked && isAnswer && <Check className="h-4 w-4 text-green-600" />}
                  {picked && isPicked && !isAnswer && <X className="h-4 w-4 text-destructive" />}
                </button>
              );
            })}
          </div>
          {picked && (
            <div className="mt-4 flex items-center justify-between gap-3 animate-fade-in">
              <p className={`text-sm font-medium ${picked === q.answer ? "text-green-700" : "text-destructive"}`}>
                {picked === q.answer ? "Correct!" : `The answer is "${q.answer}".`}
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
