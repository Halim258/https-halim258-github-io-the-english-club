import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, Plus, Send, Loader2, Trash2, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const avatarEmojis = ["👩‍💼", "👨‍🎓", "👩‍🏫", "👨‍👧‍👦", "🧑‍💻", "👩‍🎨", "👨‍🔬", "🧑‍🚀", "👩‍⚕️", "👨‍🍳"];

function getAvatar(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarEmojis[Math.abs(hash) % avatarEmojis.length];
}

interface Review {
  id: string;
  display_name: string;
  text: string;
  rating: number;
  is_mine: boolean;
  created_at: string;
}

export default function TestimonialsSection() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const { data } = await supabase.rpc("get_public_reviews", { _limit: 20 });
    if (data) setReviews(data as Review[]);
  };

  const handleSubmit = async () => {
    if (!user) return;
    if (!name.trim() || !text.trim()) {
      toast.error("Please fill in your name and review.");
      return;
    }
    if (text.trim().length < 10) {
      toast.error("Review must be at least 10 characters.");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("reviews").insert({
      user_id: user.id,
      display_name: name.trim().slice(0, 50),
      text: text.trim().slice(0, 500),
      rating,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Failed to submit review.");
    } else {
      toast.success("Thank you for your review! ⭐");
      setShowForm(false);
      setName("");
      setText("");
      setRating(5);
      fetchReviews();
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (!error) {
      toast.success("Review deleted.");
      setReviews((r) => r.filter((x) => x.id !== id));
    }
  };

  const allReviews = reviews;

  return (
    <section id="testimonials" className="border-y bg-card py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">What our students say</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              Reviews shared by learners who have chosen to publish their experience.
            </p>
          </div>

          {/* Add Review Button */}
          {user && !showForm && (
            <Button
              onClick={() => setShowForm(true)}
              variant="outline"
              className="shrink-0 self-start md:self-auto"
            >
              <Plus className="h-4 w-4" /> Write a review
            </Button>
          )}
        </motion.div>

        {/* Review Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-8 max-w-md rounded-xl border bg-background p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-base font-semibold text-foreground">Share your experience</h3>
                  <button
                    onClick={() => setShowForm(false)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <Input
                  placeholder="Your name (e.g. Sarah M.)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={50}
                  className="mb-3"
                />

                {/* Star rating */}
                <div className="mb-3 flex items-center gap-1">
                  <span className="me-2 text-sm text-muted-foreground">Rating:</span>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} onClick={() => setRating(s)} className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted">
                      <Star
                        className={`h-5 w-5 transition-colors ${
                          s <= rating ? "fill-primary text-primary" : "text-muted-foreground/40"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <Textarea
                  placeholder="Write your review here... (min 10 characters)"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  maxLength={500}
                  rows={3}
                  className="mb-1 resize-none"
                />
                <p className="mb-3 text-end text-xs text-muted-foreground">{text.length}/500</p>

                <Button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="w-full gap-2"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  Submit review
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {allReviews.length === 0 ? (
          <div className="mt-10 max-w-xl rounded-xl border border-dashed bg-background px-6 py-8 md:mt-12">
            <Quote className="mb-3 h-5 w-5 text-primary" />
            <p className="font-semibold text-foreground">Student reviews are coming soon.</p>
            <p className="mt-2 text-sm text-muted-foreground">We only display reviews submitted by learners and approved for public viewing.</p>
          </div>
        ) : (
        <div className="-me-5 mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pe-5 scrollbar-hide sm:-me-8 sm:pe-8 md:me-0 md:mt-12 md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-12 md:overflow-visible md:pe-0 lg:grid-cols-3">
          {allReviews.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i, 6) * 0.05 }}
              className="flex min-w-[min(82vw,320px)] max-w-[320px] shrink-0 snap-start flex-col border-t-2 border-primary/30 pt-6 md:min-w-0 md:max-w-none md:shrink"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-lg leading-8 text-foreground">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.display_name}</p>
                  {t.created_at && (
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {new Date(t.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                    </p>
                  )}
                </div>
                {user && t.is_mine && (
                  <button
                    onClick={() => handleDelete(t.id)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                    title="Delete review"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
