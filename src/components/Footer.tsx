import { Link } from "react-router-dom";
import { Facebook, Instagram, MapPin, Phone, MessageCircle, GraduationCap, Heart } from "lucide-react";
import { getWhatsAppUrl, openWhatsAppUrl } from "@/lib/whatsapp";
import { FACEBOOK_URL, INSTAGRAM_URL } from "@/lib/social";
import { Button } from "@/components/ui/button";

const WHATSAPP_URL = getWhatsAppUrl();

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Courses", to: "/courses" },
  { label: "Teachers", to: "/teachers" },
  { label: "Placement Test", to: "/placement-test" },
  { label: "AI Tutor", to: "/ai-tutor" },
];

const levels = [
  { label: "A1 Beginner", to: "/courses/a1" },
  { label: "A2 Elementary", to: "/courses/a2" },
  { label: "B1 Intermediate", to: "/courses/b1" },
  { label: "B2 Upper-Int", to: "/courses/b2" },
  { label: "C1 Advanced", to: "/courses/c1" },
  { label: "C2 Mastery", to: "/courses/c2" },
];

const tools = [
  { label: "Dictionary", to: "/dictionary" },
  { label: "Flashcards", to: "/flashcards" },
  { label: "Pronunciation", to: "/pronunciation" },
  { label: "Writing Practice", to: "/writing" },
  { label: "Grammar", to: "/grammar" },
  { label: "FM Radio", to: "/fm" },
];

const popularCourses = [
  { label: "IELTS & Exam Prep", to: "/courses/category/exam-prep" },
  { label: "Egyptian Schools", to: "/courses/category/egyptian-schools" },
  { label: "Speaking Courses", to: "/courses/category/communication" },
  { label: "Business English", to: "/courses/category/professional" },
  { label: "Safety English", to: "/courses/category/safety" },
  { label: "Engineering English", to: "/courses/category/engineering" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-secondary pb-20 text-secondary-foreground md:pb-0">
      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-10 min-[420px]:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-display leading-tight">The English Club</h3>
                <p className="text-xs text-secondary-foreground/60">Language school</p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-6 text-secondary-foreground/70">
              English courses in Alexandria for A1-C2, IELTS, speaking, kids, business, safety, engineering and professional communication.
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The English Club on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-secondary-foreground/15 text-secondary-foreground/80 transition-colors hover:border-secondary-foreground/40 hover:text-secondary-foreground"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The English Club on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-secondary-foreground/15 text-secondary-foreground/80 transition-colors hover:border-secondary-foreground/40 hover:text-secondary-foreground"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => openWhatsAppUrl(WHATSAPP_URL, event)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-secondary-foreground/15 text-secondary-foreground/80 transition-colors hover:border-secondary-foreground/40 hover:text-secondary-foreground"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-secondary-foreground">Navigate</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="group inline-flex items-center gap-1 text-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground hover:underline underline-offset-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Levels */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-secondary-foreground">Levels</h4>
            <ul className="space-y-2.5">
              {levels.map((level) => (
                <li key={level.to}>
                  <Link to={level.to} className="group inline-flex items-center gap-1 text-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground hover:underline underline-offset-4">
                    {level.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-secondary-foreground">Tools</h4>
            <ul className="space-y-2.5 mb-6">
              {tools.map((tool) => (
                <li key={tool.to}>
                  <Link to={tool.to} className="group inline-flex items-center gap-1 text-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground hover:underline underline-offset-4">
                    {tool.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="mb-4 text-sm font-semibold text-secondary-foreground">Popular courses</h4>
            <ul className="space-y-2.5 mb-6">
              {popularCourses.map((course) => (
                <li key={course.to}>
                  <Link to={course.to} className="group inline-flex items-center gap-1 text-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground hover:underline underline-offset-4">
                    {course.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="mb-3 text-sm font-semibold text-secondary-foreground">Contact</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/contact"
                  className="flex items-start gap-2 text-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary-foreground/50" />
                  <span className="leading-relaxed">
                    عنوانا البطاش بيانكي فوق سوبر ماركت اولاد العدل ٢
                  </span>
                </Link>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => openWhatsAppUrl(WHATSAPP_URL, event)}
                  className="flex items-start gap-2 text-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-secondary-foreground/50" />
                  +20 155 490 1390
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter / Quick action bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-base font-semibold text-secondary-foreground">Ready to start learning?</p>
            <p className="mt-0.5 text-sm text-secondary-foreground/70">Explore our learning options or talk to us about the right course for you.</p>
          </div>
          <Button asChild className="shrink-0">
            <Link to="/book-tutor">
              Book a class →
            </Link>
          </Button>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-5 py-5 sm:flex-row sm:items-center sm:px-8">
          <p className="text-xs text-secondary-foreground/60">
            © {new Date().getFullYear()} The English Club Language School. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex min-h-10 items-center gap-1 text-xs text-secondary-foreground/60 transition-colors hover:text-secondary-foreground"
            >
              Back to top ↑
            </button>
            <p className="flex items-center gap-1 text-xs text-secondary-foreground/60">
              Made with <Heart className="h-3 w-3 fill-secondary-foreground/60 text-secondary-foreground/60" /> in Alexandria
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
