import { Link } from "react-router-dom";
import { Users2, CalendarCheck, Video, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Teachers() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <Users2 className="h-7 w-7 text-primary" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Learn with a teacher</p>
        <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">Find the right teacher for your goals</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Browse teachers who are currently listed with The English Club, check available class times, and choose online lessons or in-person classes in Alexandria.
        </p>
        <Button asChild size="lg" className="mt-7 rounded-full px-7">
          <Link to="/book-tutor">Browse Teachers & Book a Class</Link>
        </Button>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5 text-center">
          <CalendarCheck className="mx-auto mb-3 h-6 w-6 text-primary" />
          <h2 className="font-semibold">See availability</h2>
          <p className="mt-2 text-sm text-muted-foreground">Choose from currently listed class times.</p>
        </div>
        <div className="rounded-2xl border bg-card p-5 text-center">
          <Video className="mx-auto mb-3 h-6 w-6 text-primary" />
          <h2 className="font-semibold">Learn online</h2>
          <p className="mt-2 text-sm text-muted-foreground">Take lessons remotely by video call.</p>
        </div>
        <div className="rounded-2xl border bg-card p-5 text-center">
          <MapPin className="mx-auto mb-3 h-6 w-6 text-primary" />
          <h2 className="font-semibold">Visit the centre</h2>
          <p className="mt-2 text-sm text-muted-foreground">Ask about in-person lessons in Alexandria.</p>
        </div>
      </div>
    </div>
  );
}
