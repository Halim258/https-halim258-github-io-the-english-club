import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Volume2,
  ChevronLeft,
  BookOpen,
  Loader2,
  Languages,
  Sparkles,
  History,
} from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useTTS } from "@/hooks/useTTS";
import { toast } from "sonner";

type Mode = "mono" | "dual";

interface Example {
  en: string;
  ar?: string;
}

interface Sense {
  partOfSpeech: string;
  level?: string;
  definition: string;
  definitionArabic?: string;
  examples?: Example[];
  synonyms?: string[];
  antonyms?: string[];
}

interface DictionaryEntry {
  word: string;
  ipa?: string;
  arabic?: string;
  senses?: Sense[];
  forms?: string[];
  collocations?: string[];
  notes?: string;
  audio?: string;
}

const HISTORY_KEY = "dictionary-history";
const SUGGESTIONS = ["resilience", "commit", "handle", "improve", "opportunity", "reliable"];

export default function Dictionary() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<Mode>("dual");
  const [entry, setEntry] = useState<DictionaryEntry | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const { speak } = useTTS();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (raw) setHistory(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  const dual = mode === "dual";

  const lookup = async (raw: string, nextMode: Mode = mode) => {
    const word = raw.trim();
    if (!word) return;
    setLoading(true);
    setError("");
    try {
      const { data, error: fnError } = await supabase.functions.invoke("dictionary-lookup", {
        body: { word, mode: nextMode },
      });
      if (fnError) throw fnError;
      if (!data || (data as { error?: string }).error) {
        throw new Error((data as { error?: string })?.error || "Lookup failed");
      }
      setEntry(data as DictionaryEntry);
      setHistory((prev) => {
        const next = [word, ...prev.filter((w) => w.toLowerCase() !== word.toLowerCase())].slice(0, 12);
        try {
          localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
        } catch {
          /* ignore */
        }
        return next;
      });
    } catch (e) {
      setEntry(null);
      const message = e instanceof Error ? e.message : "Lookup failed";
      setError(message);
      toast.error("Could not look up that word", { description: message });
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (next: Mode) => {
    setMode(next);
    if (entry?.word) void lookup(entry.word, next);
  };

  const senses = useMemo(() => entry?.senses ?? [], [entry]);

  return (
    <div className="min-h-screen">
      <section className="border-b bg-muted/30 py-10">
        <div className="container mx-auto px-4">
          <Link
            to="/courses"
            className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Courses
          </Link>
          <h1 className="font-display text-3xl font-bold md:text-4xl">Dictionary</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Type any English word to get its meaning, pronunciation, examples and word family — in
            English only, or with Arabic beside it.
          </p>

          <form
            className="mt-6 flex max-w-2xl flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              void lookup(query);
            }}
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Write a word, e.g. resilience"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-12 rounded-none pl-10 text-base"
                autoFocus
              />
            </div>
            <Button type="submit" size="lg" className="h-12 rounded-none" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Look up"}
            </Button>
          </form>

          <div className="mt-4 inline-flex border">
            <button
              type="button"
              onClick={() => switchMode("mono")}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                !dual ? "bg-primary text-primary-foreground" : "hover:bg-muted"
              }`}
            >
              English only
            </button>
            <button
              type="button"
              onClick={() => switchMode("dual")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors ${
                dual ? "bg-primary text-primary-foreground" : "hover:bg-muted"
              }`}
            >
              <Languages className="h-4 w-4" /> English + Arabic
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-wide text-muted-foreground">Try</span>
            {SUGGESTIONS.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => {
                  setQuery(word);
                  void lookup(word);
                }}
                className="border px-2.5 py-1 text-xs hover:bg-muted"
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto max-w-4xl px-4">
          {loading && (
            <div className="flex items-center gap-2 border bg-card p-6 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Looking up “{query}”…
            </div>
          )}

          {!loading && !entry && !error && (
            <div className="border bg-card p-10 text-center text-muted-foreground">
              <BookOpen className="mx-auto mb-3 h-10 w-10 opacity-30" />
              <p>Write a word above and press Look up.</p>
            </div>
          )}

          {!loading && error && (
            <div className="border bg-card p-6">
              <p className="font-medium">We could not find that word right now.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Please check the spelling and try again in a moment.
              </p>
            </div>
          )}

          {!loading && entry && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <div className="border bg-card p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-3xl font-bold capitalize">{entry.word}</h2>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      {entry.ipa && <span>{entry.ipa}</span>}
                      {dual && entry.arabic && (
                        <span dir="rtl" className="text-base font-semibold text-foreground">
                          {entry.arabic}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {entry.audio && (
                      <Button
                        variant="secondary"
                        size="sm"
                        className="gap-2 rounded-none"
                        onClick={() => new Audio(entry.audio).play()}
                      >
                        <Volume2 className="h-4 w-4" /> Native audio
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 rounded-none"
                      onClick={() => speak(entry.word)}
                    >
                      <Volume2 className="h-4 w-4" /> Listen
                    </Button>
                  </div>
                </div>

                {entry.forms?.length ? (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {entry.forms.map((form) => (
                      <Badge key={form} variant="outline" className="rounded-none">
                        {form}
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </div>

              {senses.map((sense, index) => (
                <div key={`${sense.partOfSpeech}-${index}`} className="border bg-card p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                      {sense.partOfSpeech}
                    </span>
                    {sense.level && (
                      <Badge variant="secondary" className="rounded-none text-[10px]">
                        {sense.level}
                      </Badge>
                    )}
                  </div>
                  <p className="text-lg leading-relaxed">{sense.definition}</p>
                  {dual && sense.definitionArabic && (
                    <p dir="rtl" className="mt-2 text-lg leading-relaxed text-muted-foreground">
                      {sense.definitionArabic}
                    </p>
                  )}

                  {sense.examples?.length ? (
                    <div className="mt-4 space-y-3 border-l-2 border-primary/40 pl-4">
                      {sense.examples.map((example, i) => (
                        <div key={i}>
                          <p className="italic">“{example.en}”</p>
                          {dual && example.ar && (
                            <p dir="rtl" className="text-sm text-muted-foreground">
                              {example.ar}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {(sense.synonyms?.length || sense.antonyms?.length) ? (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {sense.synonyms?.length ? (
                        <div>
                          <p className="mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">
                            Similar words
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {sense.synonyms.slice(0, 8).map((word) => (
                              <button
                                key={word}
                                type="button"
                                onClick={() => {
                                  setQuery(word);
                                  void lookup(word);
                                }}
                                className="border px-2 py-0.5 text-xs hover:bg-muted"
                              >
                                {word}
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : null}
                      {sense.antonyms?.length ? (
                        <div>
                          <p className="mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">
                            Opposites
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {sense.antonyms.slice(0, 8).map((word) => (
                              <Badge key={word} variant="outline" className="rounded-none text-[10px]">
                                {word}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ))}

              {entry.collocations?.length ? (
                <div className="border bg-card p-6">
                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <Sparkles className="h-4 w-4 text-primary" /> Common phrases
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {entry.collocations.map((phrase) => (
                      <Badge key={phrase} variant="secondary" className="rounded-none">
                        {phrase}
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : null}

              {entry.notes && (
                <div className="border bg-muted/40 p-6">
                  <p className="text-sm font-semibold">Usage note</p>
                  <p className="mt-1 text-sm text-muted-foreground">{entry.notes}</p>
                </div>
              )}
            </motion.div>
          )}

          {history.length > 0 && (
            <div className="mt-8 border bg-card p-5">
              <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <History className="h-4 w-4" /> Recent searches
              </p>
              <div className="flex flex-wrap gap-1.5">
                {history.map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => {
                      setQuery(word);
                      void lookup(word);
                    }}
                    className="border px-2.5 py-1 text-xs hover:bg-muted"
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
