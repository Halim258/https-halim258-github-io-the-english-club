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
