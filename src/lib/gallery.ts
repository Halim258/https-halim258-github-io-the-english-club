import { supabase } from "@/integrations/supabase/client";

export interface GalleryPhoto {
  id: string;
  image_url: string;
  caption: string | null;
  caption_ar: string | null;
  sort_order: number;
}

export async function fetchGalleryPhotos(limit = 24): Promise<GalleryPhoto[]> {
  const { data, error } = await supabase
    .from("gallery_photos")
    .select("id, image_url, caption, caption_ar, sort_order")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data as GalleryPhoto[]) || [];
}
