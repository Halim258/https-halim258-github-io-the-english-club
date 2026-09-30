import { useState } from "react";
import { Play, X } from "lucide-react";

type Movie = { id: string; title: string; year: number; director: string; about: string };

const MOVIES: Movie[] = [
  { id: "GwIxcEvRq0g", title: "12 Angry Men", year: 1957, director: "Sidney Lumet", about: "Twelve jurors argue over a murder case in one room — perfect for learning how to disagree and persuade." },
  { id: "laMbgNh3uns", title: "Dreams", year: 1990, director: "Akira Kurosawa", about: "Eight beautiful short dreams about nature, war and life. Calm, slow and easy to follow." },
  { id: "4X4wWC21Ck8", title: "Charade", year: 1963, director: "Stanley Donen", about: "Audrey Hepburn and Cary Grant in a funny, stylish mystery set in Paris." },
  { id: "_Q-gE-_XTis", title: "The General", year: 1926, director: "Buster Keaton", about: "A silent comedy classic with train chases — great for reading short captions." },
  { id: "H2Nm_zb3e7Q", title: "Night of the Living Dead", year: 1968, director: "George A. Romero", about: "The classic black-and-white horror film that started the zombie genre." },
];

export default function FreeMovies() {
  const [playing, setPlaying] = useState<Movie | null>(null);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-6xl">
      <header className="mb-8">
        <p className="text-xs uppercase tracking-widest text-primary font-semibold">Movies</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold mt-1">Free classic films</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Full movies you can watch for free, right here. Turn on English subtitles (CC) in the player to practise listening and reading.
        </p>
      </header>

      {playing && (
        <section className="mb-10 border border-border bg-card">
          <div className="flex items-center justify-between gap-3 p-3 border-b border-border">
            <h2 className="font-display font-bold text-lg">{playing.title} <span className="text-muted-foreground font-normal text-sm">({playing.year})</span></h2>
            <button onClick={() => setPlaying(null)} aria-label="Close" className="h-11 w-11 inline-flex items-center justify-center hover:bg-muted">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="aspect-video bg-muted">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${playing.id}?autoplay=1&cc_load_policy=1&cc_lang_pref=en&rel=0`}
              title={playing.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
          <p className="p-3 text-xs text-muted-foreground">
            Not playing? <a className="text-primary underline" href={`https://www.youtube.com/watch?v=${playing.id}`} target="_blank" rel="noreferrer">Watch on YouTube</a>
          </p>
        </section>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MOVIES.map((m) => (
          <button
            key={m.id}
            onClick={() => { setPlaying(m); window.scrollTo({ top: 0, behavior: "smooth" }); }}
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
