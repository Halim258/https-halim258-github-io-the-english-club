import { useEffect, useState } from "react";
import { Camera, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { fetchGalleryPhotos, type GalleryPhoto } from "@/lib/gallery";

interface Props {
  limit?: number;
  columns?: 2 | 3 | 4;
}

/** Public club photo grid — photos are uploaded by staff in the admin dashboard. */
export default function PhotoGallery({ limit = 12, columns = 3 }: Props) {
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

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-3xl border-none bg-transparent p-0 shadow-none [&>button]:hidden">
          {open && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="absolute -top-2 right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 text-foreground shadow"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={open.image_url}
                alt={open.caption || "Club photo"}
                className="max-h-[80vh] w-full rounded-lg object-contain"
              />
              {(open.caption || open.caption_ar) && (
                <p className="mt-2 text-center text-sm text-white">
                  {open.caption}
                  {open.caption && open.caption_ar ? " · " : ""}
                  <span dir="rtl">{open.caption_ar}</span>
                </p>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
