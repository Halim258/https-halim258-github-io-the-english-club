import { useEffect, useState } from "react";
import { Facebook, ThumbsUp, MessageCircle, Share2 } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { FACEBOOK_URL } from "@/lib/social";
import { fetchGalleryPhotos } from "@/lib/gallery";
import { supabase } from "@/integrations/supabase/client";

interface Post { id: string; text: string | null; textAr: string | null; image: string | null; url: string; created_at?: string }

async function loadPosts(): Promise<Post[]> {
  try {
    const { data } = await supabase.functions.invoke("facebook-posts");
    const fb = (data?.posts || []) as { id: string; message: string | null; image: string | null; url: string; created_at: string }[];
    if (fb.length) return fb.map((p) => ({ id: p.id, text: p.message, textAr: null, image: p.image, url: p.url, created_at: p.created_at }));
  } catch { /* fall back to gallery */ }
  const photos = await fetchGalleryPhotos(10);
  return photos.map((p) => ({ id: p.id, text: p.caption, textAr: p.caption_ar, image: p.image_url, url: FACEBOOK_URL, created_at: p.created_at }));
}

interface Props {
  title?: string;
  titleAr?: string;
  compact?: boolean;
}

/**
 * A Facebook-page-style window: page header + follow button, and a scrollable feed of
 * staff-managed posts (gallery_photos). Facebook blocks its own timeline embed for
 * logged-out visitors, so posts are uploaded by staff from the admin Photo Gallery.
 */
export default function FacebookFeed({
  title = "Latest from our Facebook",
  titleAr = "أحدث منشورات صفحتنا على فيسبوك",
  compact = false,
}: Props) {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [open, setOpen] = useState<Post | null>(null);

  useEffect(() => {
    loadPosts().then(setPosts).catch(() => setPosts([]));
  }, []);

  // No posts yet (and no Facebook key wired up): render nothing instead of an empty window.
  if (posts !== null && posts.length === 0) return null;

  return (
    <section className={compact ? "py-6" : "border-b bg-background py-10 md:py-14"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 text-center">
          <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">{title}</h2>
          <p dir="rtl" className="mt-1 text-sm text-muted-foreground">{titleAr}</p>
        </div>

        <div className="mx-auto max-w-[520px] overflow-hidden rounded-lg border bg-card shadow-sm">
          {/* Page header */}
          <div className="flex items-center gap-3 border-b bg-secondary p-3 text-secondary-foreground">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-secondary-foreground/40 bg-primary font-serif text-lg font-bold text-primary-foreground">
              EC
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">The English Club Alexandria</p>
              <p className="text-xs opacity-80">facebook.com/TheEnglishClubAlex</p>
            </div>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              <Facebook className="h-4 w-4" /> Follow · تابعنا
            </a>
          </div>

          {/* Scrollable feed */}
          <div className="h-[520px] overflow-y-auto overscroll-contain bg-muted/40 p-3">
            {posts === null ? (
              <div className="space-y-3">
                {[0, 1].map((i) => (
                  <div key={i} className="h-72 animate-pulse rounded-md bg-muted" />
                ))}
              </div>
            ) : posts.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-muted-foreground">
                <Facebook className="h-8 w-8" />
                <p>Posts coming soon</p>
                <p dir="rtl">المنشورات قادمة قريباً</p>
              </div>
            ) : (
              <div className="space-y-3">
                {posts.map((p) => (
                  <article key={p.id} className="overflow-hidden rounded-md border bg-card">
                    <div className="flex items-center gap-2 p-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">EC</div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">The English Club Alexandria</p>
                        {p.created_at && (
                          <p className="text-xs text-muted-foreground">
                            {new Date(p.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                          </p>
                        )}
                      </div>
                    </div>
                    {p.text && <p dir="auto" className="whitespace-pre-line px-3 pb-2 text-sm text-foreground">{p.text}</p>}
                    {p.textAr && <p dir="rtl" className="whitespace-pre-line px-3 pb-2 text-sm text-foreground">{p.textAr}</p>}
                    {p.image && <button type="button" onClick={() => setOpen(p)} className="block w-full">
                      <img src={p.image} alt={p.text || "Club post"} loading="lazy" decoding="async" className="max-h-[420px] w-full object-cover" />
                    </button>}
                    <div className="grid grid-cols-3 border-t text-xs text-muted-foreground">
                      {[
                        { icon: ThumbsUp, label: "Like" },
                        { icon: MessageCircle, label: "Comment" },
                        { icon: Share2, label: "Share" },
                      ].map(({ icon: Icon, label }) => (
                        <a key={label} href={p.url} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center justify-center gap-1.5 hover:bg-muted">
                          <Icon className="h-4 w-4" /> {label}
                        </a>
                      ))}
                    </div>
                  </article>
                ))}
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="block rounded-md border bg-card p-3 text-center text-sm font-semibold text-primary hover:bg-muted">
                  See more on Facebook · شوف المزيد على فيسبوك
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-4xl p-2">
          {open?.image && <img src={open.image} alt={open.text || "Club post"} className="max-h-[80vh] w-full rounded object-contain" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}
