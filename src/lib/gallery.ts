import { supabase } from "@/integrations/supabase/client";

export interface GalleryPhoto {
  id: string;
  image_url: string;
  caption: string | null;
  caption_ar: string | null;
  sort_order: number;
  created_at?: string;
}

export async function fetchGalleryPhotos(limit = 24): Promise<GalleryPhoto[]> {
  const { data, error } = await supabase.rpc("get_gallery_photos", { _limit: limit });
  if (error) throw error;
  return (data as GalleryPhoto[]) || [];
}
