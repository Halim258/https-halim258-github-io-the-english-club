export const PACKAGE_PRICE = 2000;
export const PACKAGE_REGULAR_PRICE = 2999;
export const PACKAGE_CLASSES = 8;
// Club payment number for InstaPay and Orange Cash.
export const PAY_NUMBER = "01274746031";

export type Tutor = {
  id: string; full_name: string | null; avatar_url: string | null; bio: string | null; specialties: string | null;
  avg_rating: number | null; review_count: number; video_url: string | null; headline: string | null;
  languages: string | null; student_count: number; lesson_count: number; has_account?: boolean; is_listed?: boolean;
};
export type Slot = { id: string; teacher_id: string; start_at: string; price: number };
export type TutorPackage = {
  id: string; student_id: string; teacher_id: string; classes_total: number; classes_used: number;
  mode: string; payment_method: string; payment_ref: string; status: string; note: string | null; created_at: string;
};

export const fmtSlot = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export const timeOfDay = (iso: string) => {
  const h = new Date(iso).getHours();
  return h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
};

/** Turns a YouTube link into a privacy-friendly embed URL, or null. */
export function youtubeEmbed(url?: string | null): string | null {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0` : null;
}

/** Storage reference saved in the database instead of a long-lived signed URL. */
export const mediaRef = (bucket: string, path: string) => `storage://${bucket}/${path}`;

/** Converts any signed tutor-media URL back to its storage reference before saving. */
export function toMediaRef(v?: string | null): string | null {
  if (!v) return null;
  const m = v.match(/\/storage\/v1\/object\/sign\/(tutor-photos|tutor-videos)\/([^?]+)/);
  return m ? mediaRef(m[1], decodeURIComponent(m[2])) : v;
}

/** get_tutors with photo/video references resolved into short-lived signed URLs. */
export async function fetchTutors() {
  const { supabase } = await import("@/integrations/supabase/client");
  const res = await supabase.rpc("get_tutors" as never);
  const list = ((res.data as unknown as Tutor[]) || []);
  if (!list.length) return res;
  const { data } = await supabase.functions.invoke("tutor-media", { body: { ids: list.map((t) => t.id) } });
  const media = (data?.media || {}) as Record<string, { photo: string | null; video: string | null }>;
  const isRef = (v: string | null) => !!v && (v.startsWith("storage://") || v.includes("/storage/v1/object/sign/"));
  const out = list.map((t) => {
    const m = media[t.id];
    return {
      ...t,
      avatar_url: m ? (m.photo ?? (isRef(t.avatar_url) ? null : t.avatar_url)) : (isRef(t.avatar_url) ? null : t.avatar_url),
      video_url: m ? (m.video ?? (isRef(t.video_url) ? null : t.video_url)) : (isRef(t.video_url) ? null : t.video_url),
    };
  });
  return { ...res, data: out as never };
}
