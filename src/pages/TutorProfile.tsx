import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarClock, GraduationCap, Languages, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { EgyptFlag, PackageDialog, Stars, TutorPhoto, useMessageTutor } from "@/components/tutors/TutorBits";
import { PACKAGE_CLASSES, PACKAGE_PRICE, Slot, Tutor, fmtSlot, youtubeEmbed } from "@/lib/tutors";

type Review = { id: string; rating: number; comment: string | null; student_name: string; created_at: string };

export default function TutorProfile() {
  const { id } = useParams();
  const { user } = useAuth();
  const messageTutor = useMessageTutor();
  const [t, setT] = useState<Tutor | null | undefined>(undefined);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [pkg, setPkg] = useState(false);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const [all, r, s, b] = await Promise.all([
        supabase.rpc("get_tutors" as never),
        supabase.rpc("get_tutor_reviews" as never, { _teacher_id: id } as never),
        supabase.from("tutor_slots" as never).select("*").eq("teacher_id", id).gte("start_at", new Date().toISOString()).order("start_at"),
        supabase.rpc("booked_slot_ids" as never),
      ]);
      setT(((all.data as Tutor[]) || []).find((x) => x.id === id) || null);
      setReviews((r.data as Review[]) || []);
      const taken = new Set((b.data as unknown as string[]) || []);
      setSlots(((s.data as Slot[]) || []).filter((x) => !taken.has(x.id)));
    })();
  }, [id]);

  if (t === undefined) return <div className="container py-16 text-muted-foreground">Loading…</div>;
  if (!t) return <div className="container py-16 space-y-4"><p>This tutor page is not available.</p><Link to="/book-tutor" className="underline">See all tutors</Link></div>;
  const video = youtubeEmbed(t.video_url);

  return (
    <div className="container max-w-5xl py-8 space-y-8">
      <Link to="/book-tutor" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />All tutors</Link>
      <header className="grid gap-6 md:grid-cols-[14rem_1fr]">
        <TutorPhoto t={t} className="h-56 w-56 rounded-lg" />
        <div className="space-y-3">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground flex items-center gap-3">{t.full_name || "Tutor"} <EgyptFlag /></h1>
          {t.headline && <span className="inline-flex items-center gap-1 rounded bg-secondary px-2 py-0.5 text-sm text-secondary-foreground"><Sparkles className="h-3.5 w-3.5" />{t.headline}</span>}
          <p className="flex items-center gap-2 text-muted-foreground"><GraduationCap className="h-4 w-4" />{t.specialties || "English"}</p>
          <p className="flex items-center gap-2 text-muted-foreground"><Languages className="h-4 w-4" />Speaks {t.languages || "Arabic (Native), English"}</p>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            {t.review_count > 0 ? <><Stars value={Number(t.avg_rating)} /> {t.avg_rating} · {t.review_count} reviews</> : "No reviews yet"} · {t.student_count} students · {t.lesson_count} lessons
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Button className="min-h-11" onClick={() => (user ? setPkg(true) : toast("Please sign in to book"))}>Book {PACKAGE_CLASSES}-class package · {PACKAGE_PRICE.toLocaleString()} EGP</Button>
            <Button variant="outline" className="min-h-11" onClick={() => messageTutor(t.id)}>Send message</Button>
          </div>
        </div>
      </header>

      {video && <iframe src={video} title={`${t.full_name} introduction video`} className="aspect-video w-full rounded-lg border border-border" allow="encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}

      {t.bio && <section className="space-y-2"><h2 className="font-serif text-2xl font-bold">About me</h2><p className="whitespace-pre-line text-foreground">{t.bio}</p></section>}

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold">Free times</h2>
        {slots.length === 0 ? <p className="text-muted-foreground">No free times yet.</p> : (
          <div className="flex flex-wrap gap-2">
            {slots.map((s) => <span key={s.id} className="inline-flex items-center gap-1 rounded border border-border bg-card px-3 py-2 text-sm"><CalendarClock className="h-4 w-4 text-primary" />{fmtSlot(s.start_at)}</span>)}
          </div>
        )}
        <Link to="/book-tutor#free-times" className="text-sm underline text-primary">Book a class from your package</Link>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold">Reviews</h2>
        {reviews.length === 0 ? <p className="text-muted-foreground">No reviews yet.</p> : reviews.map((r) => (
          <div key={r.id} className="border-t border-border pt-3">
            <p className="font-semibold flex items-center gap-2">{r.student_name} <Stars value={r.rating} /></p>
            {r.comment && <p className="text-muted-foreground">{r.comment}</p>}
          </div>
        ))}
      </section>

      <PackageDialog tutor={pkg ? t : null} onClose={() => setPkg(false)} />
    </div>
  );
}
