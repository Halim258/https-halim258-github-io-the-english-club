import type { ExamQuestion } from "@/lib/level-exams";

export type ExamReportData = {
  studentName: string;
  title: string;
  date: string;
  score: number;
  questions: ExamQuestion[];
  answers: number[];
};

/** Render text through the browser so Arabic names and multilingual answers survive PDF export. */
export async function downloadExamReport(data: ExamReportData) {
  await document.fonts.ready;
  const { default: jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "mm", format: "a4", compress: true });
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser could not create the report.");
  const styles = getComputedStyle(document.documentElement);
  const foreground = `hsl(${styles.getPropertyValue("--primary").trim()})`;
  let y = 16;
  const width = 1050;
  const lineHeight = 44;
  const lineMm = 7.5;

  const write = (text: string, heading = false) => {
    ctx.font = `${heading ? "bold " : ""}30px "IBM Plex Sans", sans-serif`;
    const lines: string[] = [];
    for (const paragraph of text.split("\n")) {
      let line = "";
      for (const word of paragraph.split(/\s+/)) {
        const proposed = line ? `${line} ${word}` : word;
        if (ctx.measureText(proposed).width > width - 24 && line) {
          lines.push(line); line = word;
        } else { line = proposed; }
      }
      lines.push(line);
    }
    for (const line of lines) {
      if (y + lineMm > 280) { pdf.addPage(); y = 16; }
      canvas.width = width; canvas.height = lineHeight;
      ctx.font = `${heading ? "bold " : ""}30px "IBM Plex Sans", sans-serif`;
      ctx.fillStyle = foreground;
      const rtl = /^[\s\d\p{P}]*[\u0600-\u06ff]/u.test(line);
      ctx.direction = rtl ? "rtl" : "ltr";
      ctx.textAlign = rtl ? "right" : "left";
      ctx.fillText(line, rtl ? width - 12 : 12, 33);
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 15, y, 180, lineMm, undefined, "FAST");
      y += lineMm;
    }
    y += 2;
  };

  const pct = Math.round(data.score / data.questions.length * 100);
  write("THE ENGLISH CLUB ALEXANDRIA", true);
  write(data.title, true);
  write(`Student: ${data.studentName}`);
  write(`Completed: ${data.date}`);
  write(`Result: ${pct}% · ${data.score}/${data.questions.length} correct · Pass mark: 60%`);
  write("Exam result report — not a level certificate.");
  for (const section of ["Vocabulary", "Grammar", "Conversation", "Reading"]) {
    const indices = data.questions.flatMap((q, i) => q.section === section ? [i] : []);
    const correct = indices.filter(i => data.answers[i] === data.questions[i].correct).length;
    write(`${section}: ${correct}/${indices.length}`);
  }
  write("ANSWER REVIEW", true);
  data.questions.forEach((q, i) => {
    const correct = data.answers[i] === q.correct;
    write(`${i + 1}. ${q.section} · ${correct ? "Correct" : "Needs review"}`, true);
    if (q.passage) write(`${q.passageTitle || "Passage"}\n${q.passage}`);
    write(q.question);
    write(`Your answer: ${q.options[data.answers[i]] ?? "Not answered"}`);
    if (!correct) write(`Correct answer: ${q.options[q.correct]}`);
  });
  pdf.setProperties({ title: `${data.title} — ${data.studentName}` });
  pdf.save(`English-Club-${data.title.replace(/[^a-z0-9]+/gi, "-")}-Report.pdf`);
}