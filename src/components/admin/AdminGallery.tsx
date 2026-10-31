import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ImagePlus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { fetchGalleryPhotos, type GalleryPhoto } from "@/lib/gallery";

const TEN_YEARS = 60 * 60 * 24 * 365 * 10;
const MAX_MB = 10;

async function uploadPhoto(file: File): Promise<string> {
  const path = `photos/${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`;
  const up = await supabase.storage.from("gallery").upload(path, file, { contentType: file.type });
  if (up.error) throw up.error;
  const s = await supabase.storage.from("gallery").createSignedUrl(path, TEN_YEARS);
  if (!s.data?.signedUrl) throw new Error("Upload failed");
  return s.data.signedUrl;
}

/** Staff upload & manage the public club photo gallery (shown on Home, Schedule and /gallery). */
export default function AdminGallery() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [busy, setBusy] = useState(false);
  const [caption, setCaption] = useState("");
  const [captionAr, setCaptionAr] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    try {
      setPhotos(await fetchGalleryPhotos(200));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to load photos");
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > MAX_MB * 1024 * 1024) return toast.error(`Photo must be under ${MAX_MB} MB`);
    setBusy(true);
    try {
      const url = await uploadPhoto(file);
      const { error } = await supabase.from("gallery_photos").insert({
        image_url: url,
        caption: caption.trim() || null,
        caption_ar: captionAr.trim() || null,
      });
      if (error) throw error;
      toast.success("Photo added to the gallery");
      setCaption("");
      setCaptionAr("");
      if (fileRef.current) fileRef.current.value = "";
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (p: GalleryPhoto) => {
    if (!confirm("Delete this photo from the gallery?")) return;
    const { error } = await supabase.from("gallery_photos").delete().eq("id", p.id);
    if (error) return toast.error(error.message);
    toast.success("Photo deleted");
    setPhotos((prev) => prev.filter((x) => x.id !== p.id));
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-xl font-bold text-foreground">Photo Gallery</h2>
        <p className="text-sm text-muted-foreground">
          Upload club photos (e.g. saved from our Facebook page). They appear on the home page, the schedule page and the gallery page.
        </p>
      </div>

      <div className="rounded-lg border bg-card p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Textarea rows={3} placeholder="Post text (English, optional)" value={caption} onChange={(e) => setCaption(e.target.value)} />
          <Textarea rows={3} dir="rtl" placeholder="كلام البوست (عربي، اختياري)" value={captionAr} onChange={(e) => setCaptionAr(e.target.value)} />
        </div>
        <div className="mt-3 flex items-center gap-3">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          <Button type="button" disabled={busy} onClick={() => fileRef.current?.click()} className="min-h-[44px] gap-2">
            <ImagePlus className="h-4 w-4" />
            {busy ? "Uploading…" : "Add photo"}
          </Button>
          <span className="text-xs text-muted-foreground">JPG/PNG up to {MAX_MB} MB</span>
        </div>
      </div>

      {photos.length === 0 ? (
        <p className="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground">
          No photos yet — add the first one above.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {photos.map((p) => (
            <div key={p.id} className="group relative aspect-square overflow-hidden rounded-lg border bg-card">
              <img src={p.image_url} alt={p.caption || "Club photo"} loading="lazy" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => remove(p)}
                aria-label="Delete photo"
                className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-destructive text-destructive-foreground opacity-90 transition hover:opacity-100"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              {(p.caption || p.caption_ar) && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 pb-1.5 pt-5 text-xs text-white">
                  {p.caption_ar || p.caption}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
