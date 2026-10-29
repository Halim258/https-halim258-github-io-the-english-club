-- Club photo gallery: staff upload photos (e.g. saved from the Facebook page),
-- everyone can view them. Replaces the Facebook timeline embed, which Facebook
-- blocks for logged-out visitors.

CREATE TABLE public.gallery_photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  caption text,
  caption_ar text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.gallery_photos TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.gallery_photos TO authenticated;
GRANT ALL ON public.gallery_photos TO service_role;

ALTER TABLE public.gallery_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view gallery photos"
  ON public.gallery_photos FOR SELECT
  USING (true);

CREATE POLICY "Staff manage gallery photos"
  ON public.gallery_photos FOR ALL
  USING (public.has_role(auth.uid(), 'admin'::app_role) OR public.has_role(auth.uid(), 'secretary'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role) OR public.has_role(auth.uid(), 'secretary'::app_role));

-- Storage policies for the private "gallery" bucket (viewed via signed URLs)
CREATE POLICY "Anyone can view gallery files"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'gallery');

CREATE POLICY "Staff upload gallery files"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'gallery' AND (public.has_role(auth.uid(), 'admin'::app_role) OR public.has_role(auth.uid(), 'secretary'::app_role)));

CREATE POLICY "Staff update gallery files"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'gallery' AND (public.has_role(auth.uid(), 'admin'::app_role) OR public.has_role(auth.uid(), 'secretary'::app_role)));

CREATE POLICY "Staff delete gallery files"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'gallery' AND (public.has_role(auth.uid(), 'admin'::app_role) OR public.has_role(auth.uid(), 'secretary'::app_role)));