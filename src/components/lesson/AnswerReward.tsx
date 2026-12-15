import { useEffect, useState } from "react";
import { Star, Flame, Trophy, XCircle, Sparkles } from "lucide-react";
import { isSoundEnabled, getSoundVolume } from "@/lib/ui-sounds";

/* Small synth feedback sound — no assets needed.
   Correct = rising major arpeggio, wrong = short descending buzz. */
export function playRewardSound(correct: boolean) {
  try {
    if (!isSoundEnabled()) return;
    const level = (getSoundVolume() / 100) * (correct ? 0.14 : 0.11);
    if (level <= 0) return;
    const Ctx = window.AudioContext || (window as any).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    if (ctx.state === "suspended") void ctx.resume();
    const notes = correct ? [523.25, 659.25, 783.99, 1046.5] : [349.23, 261.63, 196.0];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = correct ? "triangle" : "sawtooth";
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * (correct ? 0.085 : 0.11);
      const dur = correct ? 0.24 : 0.2;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(level, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    });
    setTimeout(() => ctx.close(), 1200);
  } catch {
    /* audio not available — silent */
  }
}


export const XP_PER_CORRECT = 10;

/* Running XP + streak badge for the lesson header */
export function XPBadge({ xp, combo }: { xp: number; combo: number }) {
  const [bump, setBump] = useState(false);
  useEffect(() => {
    if (xp === 0) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 400);
    return () => clearTimeout(t);
  }, [xp]);

  return (
    <div className="flex items-center gap-1.5">
      <div
        className={`flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary tabular-nums transition-transform duration-300 ${
          bump ? "scale-110" : "scale-100"
        }`}
        aria-label={`${xp} experience points earned this lesson`}
      >
        <Star className="h-3.5 w-3.5 fill-current" />
        {xp}
      </div>
      {combo >= 2 && (
        <div className="flex items-center gap-1 rounded-full bg-highlight px-2 py-1 text-xs font-semibold text-highlight-foreground tabular-nums">
          <Flame className="h-3.5 w-3.5" />
          {combo}
        </div>
      )}
    </div>
  );
}

const PRAISE = ["¡Excelente!", "Great job!", "Perfect!", "Brilliant!", "Nailed it!"];
const ENCOURAGE = ["Keep going!", "Almost there!", "Try the next one!", "Learning in progress!"];

/* Full-card celebratory / encouraging burst shown right after an answer */
export function AnswerReward({
  correct,
  combo,
  xp,
}: {
  correct: boolean;
  combo: number;
  xp: number;
}) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1600);
    return () => clearTimeout(t);
  }, []);

  const message = correct
    ? PRAISE[Math.floor(combo) % PRAISE.length]
    : ENCOURAGE[Math.floor(Math.random() * ENCOURAGE.length)];

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-20 flex items-center justify-center transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      aria-live="polite"
    >
      <div
        className={`flex flex-col items-center gap-1.5 rounded-xl border px-6 py-4 shadow-md transition-transform duration-500 ${
          visible ? "scale-100" : "scale-95"
        } ${
          correct
            ? "border-highlight bg-highlight text-highlight-foreground"
            : "border-destructive/30 bg-card"
        }`}
      >
        {correct ? (
          <Trophy className="h-6 w-6" />
        ) : (
          <XCircle className="h-6 w-6 text-destructive" />
        )}
        <p
          className={`text-base font-semibold ${
            correct ? "" : "text-destructive"
          }`}
        >
          {message}
        </p>
        {correct ? (
          <p className="flex items-center gap-1 text-sm font-medium">
            <Sparkles className="h-3.5 w-3.5" /> +{xp} XP
            {combo >= 2 && <span className="ms-1">· {combo}x streak</span>}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            No XP — streak reset
          </p>
        )}
      </div>
    </div>
  );
}