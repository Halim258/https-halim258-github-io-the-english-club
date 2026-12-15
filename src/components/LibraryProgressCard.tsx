import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen, Headphones, Newspaper, BookMarked, Library as LibraryIcon, ArrowRight, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Badge } from "@/components/ui/badge";

type Row = {
  id: string;
  item_type: "book" | "audiobook" | "article" | "word";
  item_key: string;
  title: string;
  subtitle: string | null;
  image_url: string | null;
  url: string | null;
  viewed_at: string;
  completed: boolean;
};

const TYPE_META = {
  book: { icon: BookOpen, label: "Books read" },
  audiobook: { icon: Headphones, label: "Audiobooks started" },
  article: { icon: Newspaper, label: "Articles viewed" },
  word: { icon: BookMarked, label: "Words looked up" },
} as const;

export default function LibraryProgressCard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    supabase
      .from("library_history")
      .select("id,item_type,item_key,title,subtitle,image_url,url,viewed_at,completed")
      .eq("user_id", user.id)
      .order("viewed_at", { ascending: false })
      .then(({ data }) => {
        setRows((data as Row[]) || []);
        setLoading(false);
      });
  }, [user]);

  // Always render a card so the parent FadeInUp/in-view animation has stable
  // content from the first paint — otherwise the wrapper can stay at opacity:0
  // and clicks on the "Open Library" link land on layers behind it.
  const goLibrary = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigate("/library");
  };

  if (loading) {
    return (
      <div className="rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold flex items-center gap-2">
            <LibraryIcon className="h-4 w-4 text-primary" />
            Library Progress
          </h2>
          <Link to="/library" onClick={goLibrary} className="min-h-10 text-sm text-primary hover:underline inline-flex items-center gap-1">
            Open Library <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
        </div>
        <div className="h-16 rounded-lg bg-muted/40 animate-pulse" />
      </div>
    );
  }

  const counts = (Object.keys(TYPE_META) as (keyof typeof TYPE_META)[]).map((t) => ({
    type: t,
    total: rows.filter((r) => r.item_type === t).length,
    completed: rows.filter((r) => r.item_type === t && r.completed).length,
  }));
  const totalViewed = rows.length;
  const totalCompleted = rows.filter((r) => r.completed).length;
  const recent = rows.slice(0, 3);

  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold flex items-center gap-2">
          <LibraryIcon className="h-4 w-4 text-primary" />
          Library Progress
        </h2>
        <Link to="/library" onClick={goLibrary} className="relative z-10 min-h-10 text-sm text-primary hover:underline inline-flex items-center gap-1">
          Open Library <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </Link>
      </div>

      {totalViewed === 0 ? (
        <div className="py-4">
          <p className="text-sm text-muted-foreground mb-3">You haven't opened anything from the Library yet.</p>
          <Link to="/library" onClick={goLibrary} className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            Browse free books, audiobooks & news <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {counts.map(({ type, total, completed }) => {
              const meta = TYPE_META[type];
              const Icon = meta.icon;
              return (
                <div key={type} className="rounded-lg border p-3">
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground leading-tight">
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="min-w-0">{meta.label}</span>
                  </p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums leading-tight">{total}</p>
                  {completed > 0 && (
                    <Badge variant="outline" className="text-xs mt-1 px-1.5 py-0 font-normal inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> {completed} done
                    </Badge>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium">Recently opened</h3>
            <span className="text-xs text-muted-foreground">{totalCompleted}/{totalViewed} completed</span>
          </div>
          <div className="space-y-1.5">
            {recent.map((r) => {
              const meta = TYPE_META[r.item_type];
              const Icon = meta.icon;
              const Wrapper: any = r.url ? "a" : "div";
              const props = r.url ? { href: r.url, target: "_blank", rel: "noreferrer" } : {};
              return (
                <Wrapper
                  key={r.id}
                  {...props}
                  className="flex min-h-10 items-center gap-2.5 rounded-lg border px-2.5 py-2 hover:bg-muted/40 transition-colors"
                >
                  {r.image_url ? (
                    <img src={r.image_url} alt="" className="h-8 w-8 rounded object-cover bg-muted shrink-0" />
                  ) : (
                    <div className="h-8 w-8 rounded bg-muted flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1">{r.title}</p>
                    <p className="text-xs text-muted-foreground line-clamp-1">{r.subtitle || meta.label}</p>
                  </div>
                  {r.completed && <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />}
                </Wrapper>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}