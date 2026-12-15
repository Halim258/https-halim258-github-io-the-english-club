import { useEffect, useState } from "react";
import { CheckCircle2, Eye, EyeOff, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ExamPrepUnit } from "@/data/exam-preparation-course";

export default function ExamPreparationPractice({ unit, lessonKey, userId, speak, stop, speaking }: {
  unit: ExamPrepUnit;
  lessonKey: string;
  userId?: string;
  speak: (text: string) => void;
  stop: () => void;
  speaking: boolean;
}) {
  const storageKey = `exam-preparation-response:${userId ?? "guest"}:${lessonKey}`;
  const [response, setResponse] = useState(() => {
    try { return localStorage.getItem(storageKey) ?? ""; } catch { return ""; }
  });
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [showText, setShowText] = useState(unit.skill !== "Listening");
  useEffect(() => {
    try { localStorage.setItem(storageKey, response); } catch { /* storage unavailable */ }
  }, [storageKey, response]);
  const wordCount = response.trim().split(/\s+/).filter(Boolean).length;
  const correct = unit.questions.filter((question, index) => answers[index] === question.correct).length;
  return (
    <div className="flex-1 min-h-0 overflow-y-auto px-4 py-5">
      <div className="mx-auto max-w-3xl space-y-8 pb-8">
        <header className="border-b pb-5">
          <p className="mb-1 text-sm text-muted-foreground">Week {unit.week} · {unit.exam} · {unit.skill}</p>
          <h2 className="text-2xl font-semibold">{unit.title}</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{unit.teach}</p>
        </header>
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-semibold">{unit.skill === "Listening" ? "Listening practice" : "Task material"}</h3>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" className="min-h-10" onClick={() => speaking ? stop() : speak(unit.text)}>
                {speaking ? <VolumeX className="me-2 h-4 w-4" /> : <Volume2 className="me-2 h-4 w-4" />}
                {speaking ? "Stop audio" : "Play practice audio"}
              </Button>
              <Button variant="outline" className="min-h-10" aria-expanded={showText} onClick={() => setShowText(value => !value)}>
                {showText ? <EyeOff className="me-2 h-4 w-4" /> : <Eye className="me-2 h-4 w-4" />}
                {showText ? "Hide text" : "Show transcript"}
              </Button>
            </div>
          </div>
          {showText && <p className="whitespace-pre-line rounded-lg bg-muted/50 p-4 text-base leading-7">{unit.text}</p>}
          {unit.skill === "Listening" && <p className="text-sm text-muted-foreground">Synthetic practice audio · official recordings linked in the course overview</p>}
          {unit.title.includes("Listen and Repeat") && <div className="flex flex-wrap gap-2">
            {unit.text.split("\n").filter(Boolean).map((sentence, index) => <Button key={sentence} variant="outline" className="min-h-10" onClick={() => speak(sentence)}><Volume2 className="me-2 h-4 w-4" />Sentence {index + 1}</Button>)}
          </div>}
        </section>
        <section className="space-y-5 border-t pt-6">
          <h3 className="text-lg font-semibold">Understanding check</h3>
          {unit.questions.map((question, index) => <fieldset key={question.question} className="space-y-2">
            <legend className="mb-2 text-base font-semibold">{index + 1}. {question.question}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {question.options.map((option, optionIndex) => <Button key={option} variant="outline"
                disabled={checked} aria-pressed={answers[index] === optionIndex} onClick={() => setAnswers(previous => ({ ...previous, [index]: optionIndex }))}
                className={`h-auto min-h-11 justify-start whitespace-normal rounded-lg py-3 text-start text-base font-normal disabled:opacity-100 ${
                  checked && optionIndex === question.correct ? "border-success bg-success/10 text-foreground" :
                  checked && answers[index] === optionIndex ? "border-destructive bg-destructive/10 text-foreground" :
                  answers[index] === optionIndex ? "border-primary bg-primary/10 text-foreground hover:bg-primary/10" :
                  checked ? "text-muted-foreground opacity-60" : "hover:border-primary hover:bg-primary/5"
                }`}>
                <span className="me-2 shrink-0 text-sm text-muted-foreground">{String.fromCharCode(65 + optionIndex)}.</span>{option}
              </Button>)}
            </div>
            {checked && <p className={answers[index] === question.correct ? "text-sm text-success" : "text-sm text-destructive"}>
              {answers[index] === question.correct ? "Correct" : "Review"} · {question.options[question.correct]}
            </p>}
          </fieldset>)}
          <div className="flex flex-wrap items-center gap-3">
            <Button disabled={Object.keys(answers).length < unit.questions.length || checked} onClick={() => setChecked(true)}><CheckCircle2 className="me-2 h-4 w-4" />Check answers</Button>
            {checked && <><p role="status" className="text-sm font-semibold">{correct}/{unit.questions.length} correct · practice only</p><Button variant="outline" onClick={() => { setAnswers({}); setChecked(false); }}><RotateCcw className="me-2 h-4 w-4" />Retry</Button></>}
          </div>
        </section>
        <section className="space-y-4 border-t pt-6">
          <h3 className="text-lg font-semibold">Your exam task</h3>
          <p className="whitespace-pre-line text-base leading-7">{unit.task}</p>
          <label htmlFor={`response-${lessonKey}`} className="block text-sm font-semibold">Written response / speaking notes</label>
          <textarea id={`response-${lessonKey}`} value={response} onChange={event => setResponse(event.target.value)} rows={8}
            className="w-full rounded-lg border border-input bg-background p-4 text-base leading-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Your response…" />
          <p className="text-sm text-muted-foreground">{wordCount} words · saved on this device</p>
          <h4 className="text-sm font-semibold">Review criteria</h4>
          <ul className="space-y-2">{unit.criteria.map(criterion => <li key={criterion} className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{criterion}</li>)}</ul>
          <Button variant="outline" aria-expanded={showModel} onClick={() => setShowModel(value => !value)}>{showModel ? <EyeOff className="me-2 h-4 w-4" /> : <Eye className="me-2 h-4 w-4" />}{showModel ? "Hide model / feedback" : "Show model / feedback"}</Button>
          {showModel && <p className="whitespace-pre-line rounded-lg bg-muted/50 p-4 text-base leading-7">{unit.model}</p>}
        </section>
      </div>
    </div>
  );
}