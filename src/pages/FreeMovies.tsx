import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Play, X, BookOpen, KeyRound, Volume2, ChevronDown, ChevronLeft, Film, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { MOVIE_STUDY } from "@/data/movie-study";
import MoviePractice from "@/components/movies/MoviePractice";

type Movie = { id: string; title: string; year: number; director: string; about: string };

const MOVIES: Movie[] = [
  { id: "4jx0qMG_0ss", title: "Dreams", year: 1990, director: "Akira Kurosawa", about: "Eight beautiful short dreams about nature, war and life. Calm, slow and easy to follow." },
  { id: "E21hRISkLBA", title: "His Girl Friday", year: 1940, director: "Howard Hawks", about: "A fast-talking newspaper editor tries to win back his reporter ex-wife — wonderful rapid-fire dialogue for listening practice." },
  { id: "FC6jFoYm3xs", title: "Nosferatu", year: 1922, director: "F.W. Murnau", about: "The original vampire film. A silent classic you can follow without much English." },
  { id: "Q9hFQDNyTCU", title: "Metropolis", year: 1927, director: "Fritz Lang", about: "A famous silent science-fiction film about a futuristic city, told through striking images." },
  { id: "_QmMHu1mhLE", title: "Sherlock Jr.", year: 1924, director: "Buster Keaton", about: "A cinema projectionist dreams of being a detective in this inventive silent comedy full of visual gags." },
  { id: "IP0KB2XC29o", title: "The Cabinet of Dr. Caligari", year: 1920, director: "Robert Wiene", about: "A landmark silent mystery about a hypnotist and his sleepwalking assistant, with unforgettable visuals." },
  { id: "aI0tWZc8gP4", title: "The Phantom of the Opera", year: 1925, director: "Rupert Julian", about: "Lon Chaney's iconic performance as the masked phantom haunting the Paris Opera House." },
  { id: "tap67KjjPu8", title: "Detour", year: 1945, director: "Edgar G. Ulmer", about: "A tense little film noir about a hitchhiker's fateful trip — clearly spoken 1940s American English." },
  { id: "BhbPMf7Jz10", title: "D.O.A.", year: 1949, director: "Rudolph Maté", about: "A poisoned man races against time to find his own killer, with crisp, easy-to-follow dialogue." },
  { id: "Z6FSseGGG3Y", title: "The Stranger", year: 1946, director: "Orson Welles", about: "A war-crimes investigator hunts a fugitive hiding in a small American town. Clear, formal English." },
  { id: "4MBLJcr-dt0", title: "Suddenly", year: 1954, director: "Lewis Allen", about: "Frank Sinatra plays a gunman plotting an assassination in this tense, dialogue-driven thriller." },
  { id: "RmSdum4BMqI", title: "The 39 Steps", year: 1935, director: "Alfred Hitchcock", about: "An early Hitchcock thriller about a man wrongly accused of murder — classic British English." },
  { id: "ZRzX4uxHU4k", title: "Safety Last!", year: 1923, director: "Fred C. Newmeyer & Sam Taylor", about: "Harold Lloyd's famous silent comedy with the iconic building-climb stunt." },
  { id: "eu0MxIWwIjc", title: "Steamboat Bill, Jr.", year: 1928, director: "Buster Keaton", about: "Keaton's masterpiece with the legendary cyclone sequence — fun, visual and easy to follow." },
  { id: "QJaXxY3citM", title: "The Lost World", year: 1925, director: "Harry O. Hoyt", about: "The first great dinosaur adventure, based on Arthur Conan Doyle's novel." },
  { id: "mDOyPxSmIL0", title: "Little Shop of Horrors", year: 1960, director: "Roger Corman", about: "A quirky dark comedy about a florist and his hungry plant, with fun conversational dialogue." },
];

function speak(text: string) {
  try {
    window.speechSynthesis?.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  } catch {
    // TTS not available — silently ignore
  }
}

export default function FreeMovies() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Movie | null>(null);
  const [watching, setWatching] = useState(false);
  const [flash, setFlash] = useState(false);

  const goBack = () => {
    // If a film is open, Back first closes it and returns to the film list.
    if (selected) {
      closeMovie();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    // Only go back inside the site. On a fresh open there is no earlier
    // site page, so going "back" left the site or did nothing — go Home instead.
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate("/");
  };

  const openMovie = (m: Movie) => {
    setSelected(m);
    setWatching(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeMovie = () => {
    setSelected(null);
    setWatching(false);
  };

  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const onSame = (e: Event) => {
      if ((e as CustomEvent).detail !== "/movies") return;
      closeMovie();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setFlash(true);
      clearTimeout(t);
      t = setTimeout(() => setFlash(false), 1500);
      toast("You're on Movies — pick a film below", { id: "movies-same-page", duration: 2000 });
    };
    window.addEventListener("nav:same-page", onSame);
    return () => {
      window.removeEventListener("nav:same-page", onSame);
      clearTimeout(t);
    };
  }, []);

  const refreshMovies = () => window.dispatchEvent(new CustomEvent("nav:same-page", { detail: "/movies" }));

  const study = selected ? MOVIE_STUDY[selected.id] : null;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-6xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={goBack}
          className="inline-flex items-center gap-1.5 h-10 px-4 text-sm font-semibold border border-border bg-card hover:bg-muted transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        <div role="tablist" aria-label="Movies sections" className="inline-flex border border-border bg-card">
          <button
            role="tab"
            aria-selected="true"
            onClick={refreshMovies}
            className="inline-flex items-center gap-1.5 h-10 px-4 text-sm font-semibold bg-primary text-primary-foreground"
          >
            <Film className="h-4 w-4" />
            Free films
          </button>
          <Link
            role="tab"
            aria-selected="false"
            to="/courses/movies"
            className="inline-flex items-center gap-1.5 h-10 px-4 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
          >
            <GraduationCap className="h-4 w-4" />
            Movies course (lessons)
          </Link>
        </div>
      </div>

      <header className="mb-8">
        <button
          type="button"
          onClick={refreshMovies}
          className="text-xs uppercase tracking-widest text-primary font-semibold hover:underline underline-offset-2"
        >
          Movies
        </button>
        <h1 className="font-display text-3xl md:text-4xl font-bold mt-1">Free classic films</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Before you watch each film, read about its idea and learn its key words. Turn on English subtitles (CC) in the player to practise listening and reading.
        </p>
      </header>

      {selected && (
        <section className="mb-10 border border-border bg-card">
          <div className="flex items-start justify-between gap-3 p-4 border-b border-border">
            <div>
              <h2 className="font-display font-bold text-lg md:text-xl">{selected.title} <span className="text-muted-foreground font-normal text-sm">({selected.year})</span></h2>
              <p className="text-xs text-muted-foreground mt-0.5">{selected.director}</p>
            </div>
            <button onClick={closeMovie} aria-label="Close" className="h-11 w-11 shrink-0 inline-flex items-center justify-center hover:bg-muted">
              <X className="h-5 w-5" />
            </button>
          </div>

          {study && !watching && (
            <div>
              {/* The idea of the film */}
              <div className="p-4 md:p-6 border-b border-border">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="h-4 w-4 text-primary" />
                  <h3 className="text-xs uppercase tracking-widest text-primary font-semibold">Before you watch · The idea of the film</h3>
                </div>
                <p className="font-display font-bold text-lg md:text-xl mb-3">{study.idea}</p>
                {study.reading.map((para, i) => (
                  <p key={i} className="text-base md:text-lg leading-relaxed mb-3 last:mb-0">{para}</p>
                ))}
              </div>

              {/* Key words */}
              <div className="p-4 md:p-6 border-b border-border">
                <div className="border-b border-border pb-3 mb-5">
                  <div className="flex items-center gap-2">
                    <KeyRound className="h-4 w-4 text-primary" />
                    <h3 className="text-xs uppercase tracking-widest text-primary font-semibold">The most important words</h3>
                  </div>
                  <p className="text-[11px] uppercase tracking-widest text-muted-foreground mt-1 font-medium ml-6">Vocabulary study</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {study.vocab.map((v, i) => {
                    const parts = v.example.split(new RegExp(`(${v.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "i"));
                    return (
                      <div key={v.word} className="group relative bg-card border border-border p-4 md:p-5 shadow-[3px_3px_0_0_hsl(var(--border)/0.4)] hover:shadow-[5px_5px_0_0_hsl(var(--primary)/0.15)] transition-shadow duration-300">
                        <span className={`absolute top-0 left-0 w-1 h-full ${i % 2 === 0 ? "bg-primary" : "bg-foreground"}`} aria-hidden="true" />
                        <div className="flex items-start justify-between gap-2 mb-2 pl-2">
                          <h4 className="font-display font-bold text-lg md:text-xl leading-snug">{v.word}</h4>
                          <button
                            onClick={() => speak(`${v.word}. ${v.meaning}. ${v.example}`)}
                            aria-label={`Listen to ${v.word}`}
                            className="h-9 w-9 shrink-0 rounded-full inline-flex items-center justify-center bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-primary italic text-sm font-medium mb-3 pl-2">{v.meaning}</p>
                        <div className="pl-2.5 border-l-2 border-border ml-2">
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {parts.map((p, j) =>
                              p.toLowerCase() === v.word.toLowerCase() ? (
                                <span key={j} className="font-semibold text-foreground">{p}</span>
                              ) : (
                                <span key={j}>{p}</span>
                              )
                            )}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <MoviePractice study={study} movieId={selected?.id ?? ""} />

              <div className="p-4 md:p-6">
                <button
                  onClick={() => {
                    setWatching(true);
                    setTimeout(() => document.getElementById("movie-player")?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-8 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                >
                  <Play className="h-5 w-5" />
                  Now watch the movie
                </button>
                <p className="text-xs text-muted-foreground mt-3">
                  Tip: while you watch, turn on the subtitles (CC) in the player. Listen for the words you just learned.
                </p>
              </div>
            </div>
          )}

          {(watching || !study) && (
            <div>
              <div id="movie-player" className="aspect-video bg-muted scroll-mt-24">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${selected.id}?autoplay=1&playsinline=1&cc_load_policy=1&cc_lang_pref=en&rel=0&origin=${encodeURIComponent(window.location.origin)}`}
                  title={selected.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 p-3">
                <p className="text-xs text-muted-foreground">
                  Not playing? <a className="text-primary underline" href={`https://www.youtube.com/watch?v=${selected.id}`} target="_blank" rel="noreferrer">Watch on YouTube</a>
                </p>
                {study && (
                  <button
                    onClick={() => { setWatching(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="h-9 px-3 text-xs border border-border inline-flex items-center gap-1.5 hover:bg-muted"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                    Back to the words &amp; reading
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      <div className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 transition-shadow duration-500 ${flash ? "ring-2 ring-primary ring-offset-4 ring-offset-background" : ""}`}>
        {MOVIES.map((m) => (
          <button
            key={m.id}
            onClick={() => openMovie(m)}
            className="group text-left border border-border bg-card hover:shadow-lg transition-shadow"
          >
            <div className="relative aspect-video overflow-hidden bg-muted">
              <img src={`https://i.ytimg.com/vi/${m.id}/hqdefault.jpg`} alt={m.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="h-14 w-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                  <Play className="h-6 w-6 ml-0.5" />
                </span>
              </span>
            </div>
            <div className="p-4">
              <h3 className="font-display font-bold text-lg">{m.title}</h3>
              <p className="text-xs text-muted-foreground">{m.year} · {m.director}</p>
              <p className="text-sm mt-2">{m.about}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
