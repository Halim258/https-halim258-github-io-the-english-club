import { Link } from "react-router-dom";
import { MessageCircle, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

const CLUB_WHATSAPP = "201554901390";

/** Shown instead of an empty list so visitors can still book through the club's WhatsApp. */
export default function WhatsAppBookingCard({
  title = "Book your class on WhatsApp",
  description = "Message us and we'll find a time and teacher that suit you.",
  message = "Hi, I'd like to book an English class",
}: { title?: string; description?: string; message?: string }) {
  const href = `https://wa.me/${CLUB_WHATSAPP}?text=${encodeURIComponent(message)}`;
  return (
    <div className="rounded-sm border-t-4 border-primary bg-card p-6 md:p-8 text-center shadow-soft space-y-4">
      <MessageCircle className="mx-auto h-10 w-10 text-primary" aria-hidden />
      <h3 className="font-serif text-2xl font-bold text-foreground">{title}</h3>
      <p className="text-muted-foreground max-w-md mx-auto">{description}</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button asChild className="min-h-11">
          <a href={href} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4 mr-2" />Chat on WhatsApp</a>
        </Button>
        <Button asChild variant="outline" className="min-h-11">
          <Link to="/placement-test"><GraduationCap className="h-4 w-4 mr-2" />Take the free placement test</Link>
        </Button>
      </div>
    </div>
  );
}
