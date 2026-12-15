import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen, Volume2, RefreshCw } from "lucide-react";
import { useTTS } from "@/hooks/useTTS";

const words = [
  { word: "Resilient", phonetic: "/rɪˈzɪl.i.ənt/", meaning: "Able to recover quickly from difficulties", example: "She's incredibly resilient and always bounces back.", level: "B2" },
  { word: "Eloquent", phonetic: "/ˈel.ə.kwənt/", meaning: "Fluent or persuasive in speaking or writing", example: "He gave an eloquent speech at the ceremony.", level: "C1" },
  { word: "Ambiguous", phonetic: "/æmˈbɪɡ.ju.əs/", meaning: "Open to more than one interpretation", example: "The ending of the movie was deliberately ambiguous.", level: "B2" },
  { word: "Serendipity", phonetic: "/ˌser.ənˈdɪp.ɪ.ti/", meaning: "The occurrence of happy events by chance", example: "Finding that bookshop was pure serendipity.", level: "C1" },
  { word: "Pragmatic", phonetic: "/præɡˈmæt.ɪk/", meaning: "Dealing with things in a practical way", example: "We need a more pragmatic approach to this problem.", level: "B2" },
  { word: "Quintessential", phonetic: "/ˌkwɪn.tɪˈsen.ʃəl/", meaning: "Representing the most perfect example", example: "She's the quintessential modern leader.", level: "C1" },
  { word: "Meticulous", phonetic: "/məˈtɪk.jə.ləs/", meaning: "Showing great attention to detail", example: "His meticulous planning ensured the event's success.", level: "B2" },
  { word: "Ephemeral", phonetic: "/ɪˈfem.ər.əl/", meaning: "Lasting for a very short time", example: "Social media fame is often ephemeral.", level: "C2" },
  { word: "Ubiquitous", phonetic: "/juːˈbɪk.wɪ.təs/", meaning: "Present, appearing, or found everywhere", example: "Smartphones have become ubiquitous in modern life.", level: "C1" },
  { word: "Perseverance", phonetic: "/ˌpɜː.sɪˈvɪə.rəns/", meaning: "Persistence in doing something despite difficulty", example: "Her perseverance paid off when she passed the exam.", level: "B2" },
  { word: "Inevitable", phonetic: "/ɪˈnev.ɪ.tə.bəl/", meaning: "Certain to happen; unavoidable", example: "Change is inevitable in any growing organization.", level: "B1" },
  { word: "Versatile", phonetic: "/ˈvɜː.sə.taɪl/", meaning: "Able to adapt or be adapted to many functions", example: "She's a versatile performer who excels in every genre.", level: "B2" },
  { word: "Gregarious", phonetic: "/ɡrɪˈɡeə.ri.əs/", meaning: "Fond of company; sociable", example: "His gregarious nature makes him popular at parties.", level: "C1" },
  { word: "Tenacious", phonetic: "/tɪˈneɪ.ʃəs/", meaning: "Tending to keep a firm hold of something", example: "She's a tenacious negotiator who never gives up.", level: "C1" },
];

export default function WordOfTheDay() {
  const dayIndex = Math.floor(Date.now() / 86400000) % words.length;
  const [currentIndex, setCurrentIndex] = useState(dayIndex);
  const word = words[currentIndex];
  const { speak } = useTTS();

  const shuffle = () => {
    let next = currentIndex;
    while (next === currentIndex) next = Math.floor(Math.random() * words.length);
    setCurrentIndex(next);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-xl border bg-background p-6"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-semibold">
          <BookOpen className="h-4 w-4 text-primary" />
          Word of the day
        </h3>
        <div className="flex items-center gap-1">
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
            {word.level}
          </span>
          <button
            onClick={shuffle}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            title="New word"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <h4 className="font-display text-3xl font-bold">{word.word}</h4>
        <button
          onClick={() => speak(word.word)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-primary transition-colors hover:bg-primary/10"
          title="Listen"
        >
          <Volume2 className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-1 font-mono text-sm text-muted-foreground">{word.phonetic}</p>
      <p className="mt-4 text-base leading-7">{word.meaning}</p>
      <p className="mt-4 border-s-2 border-primary/40 ps-3 text-sm italic leading-6 text-muted-foreground">
        "{word.example}"
      </p>
    </motion.div>
  );
}
