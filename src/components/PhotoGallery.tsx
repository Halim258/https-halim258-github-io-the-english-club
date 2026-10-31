import { useEffect, useRef, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { fetchGalleryPhotos, type GalleryPhoto } from "@/lib/gallery";

interface Props {
  limit?: number;
  columns?: 2 | 3 | 4;
  /** "grid" = even wall of photos, "strip" = one swipeable row of photos */
  variant?: "grid" | "strip";
}

/** Public club photos — uploaded by staff in the admin dashboard. */
export default function PhotoGallery({ limit = 12, columns = 3, variant = "grid" }: Props) {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    fetchGalleryPhotos(limit)
      .then(setPhotos)
      .catch(() => setPhotos([]))
      .finally(() => setLoaded(true));
  }, [limit]);

  if (loaded && photos.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed bg-card py-10 text-center">
        <Camera className="h-8 w-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Photos coming soon — صورنا قادمة قريباً</p>
      </div>
    );
  }

  if (variant === "strip") {
    return (
      <>
        <PhotoStrip photos={photos} onOpen={setOpen} />
        <PhotoLightbox photo={open} onClose={() => setOpen(null)} />
      </>
    );
  }

  const cols =
    columns === 4
      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
      : columns === 2
        ? "grid-cols-2"
        : "grid-cols-2 sm:grid-cols-3";

  return (
    <>
      <div className={`grid gap-3 ${cols}`}>
        {photos.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setOpen(p)}
            className="group relative aspect-square overflow-hidden rounded-lg border bg-card focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <img
              src={p.image_url}
              alt={p.caption || "Club photo"}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {(p.caption || p.caption_ar) && (
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 pb-1.5 pt-6 text-left text-xs font-medium text-white">
                {p.caption_ar || p.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      <PhotoLightbox photo={open} onClose={() => setOpen(null)} />
    </>
  );
}

/** One swipeable row: scroll by touch, mouse wheel or the arrow buttons. */
function PhotoStrip({ photos, onOpen }: { photos: GalleryPhoto[]; onOpen: (p: GalleryPhoto) => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  const refreshArrows = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    refreshArrows();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", refreshArrows, { passive: true });
    window.addEventListener("resize", refreshArrows);
    return () => {
      el.removeEventListener("scroll", refreshArrows);
      window.removeEventListener("resize", refreshArrows);
    };
  }, [photos.length]);

  const nudge = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(240, el.clientWidth * 0.8), behavior: "smooth" });
  };

  const scrollable = !atStart || !atEnd;

  return (
    <div className="relative">
      <div
        ref={trackRef}
        data-gallery-strip
        className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2"
      >
        {photos.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onOpen(p)}
            className="group relative w-[62vw] shrink-0 snap-start overflow-hidden rounded-lg border bg-card focus:outline-none focus:ring-2 focus:ring-primary sm:w-[300px]"
          >
            <img
              src={p.image_url}
              alt={p.caption || "Club photo"}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute left-2 top-2 rounded-full bg-background/85 px-2 py-0.5 text-[11px] font-semibold text-foreground">
              {i + 1} / {photos.length}
            </span>
            {(p.caption || p.caption_ar) && (
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-2 pt-7 text-left text-xs font-medium text-white">
                {p.caption_ar || p.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      {scrollable && (
        <>
          <button
            type="button"
            onClick={() => nudge(-1)}
            disabled={atStart}
            aria-label="Previous photos"
            className="absolute -left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-background/95 text-foreground shadow-md transition hover:bg-background disabled:pointer-events-none disabled:opacity-0 sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            disabled={atEnd}
            aria-label="Next photos"
            className="absolute -right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-background/95 text-foreground shadow-md transition hover:bg-background disabled:pointer-events-none disabled:opacity-0 sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {scrollable && (
        <p className="mt-1 text-center text-[11px] text-muted-foreground sm:text-right">
          Swipe for more · اسحب لمشاهدة المزيد
        </p>
      )}
    </div>
  );
}

function PhotoLightbox({ photo, onClose }: { photo: GalleryPhoto | null; onClose: () => void }) {
  return (
    <Dialog open={!!photo} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-3xl border-none bg-transparent p-0 shadow-none [&>button]:hidden">
        {photo && (
          <div className="relative">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute -top-2 right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 text-foreground shadow"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={photo.image_url}
              alt={photo.caption || "Club photo"}
              className="max-h-[80vh] w-full rounded-lg object-contain"
            />
            {(photo.caption || photo.caption_ar) && (
              <p className="mt-2 text-center text-sm text-white">
                {photo.caption}
                {photo.caption && photo.caption_ar ? " · " : ""}
                <span dir="rtl">{photo.caption_ar}</span>
              </p>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
