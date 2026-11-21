import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback, useRef } from "react";
import { Menu, X, Moon, Sun, User, LogOut, ChevronDown, Search, MessageCircle, Timer } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import StudyReminder from "@/components/StudyReminder";
import NotificationBell from "@/components/NotificationBell";
import SoundToggle from "@/components/SoundToggle";

import { useAuth } from "@/hooks/useAuth";
import { useTTS } from "@/hooks/useTTS";
import { useUnfinishedAudiobook } from "@/hooks/useUnfinishedAudiobook";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/logo-transparent.png";

const primaryLinks = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/placement-test", label: "Placement Test" },
  { to: "/ai-tutor", label: "AI Tutor" },
  { to: "/community", label: "Community" },
];

const moreLinks = [
  { to: "/student-portal", label: "Student Portal" },
  { to: "/dictionary", label: "Dictionary" },
  { to: "/flashcards", label: "Flashcards" },
  { to: "/library", label: "Library" },
  { to: "/groups", label: "Groups" },
  { to: "/schedule", label: "Schedule" },
  { to: "/book-tutor", label: "Book a Tutor" },
  { to: "/my-classes", label: "My Classes" },
  { to: "/idioms", label: "Idioms & Phrasal Verbs" },
  { to: "/writing", label: "Writing" },
  { to: "/grammar", label: "Grammar" },
  { to: "/progress", label: "My Progress" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/pronunciation", label: "Pronunciation" },
  { to: "/movies", label: "Movies" },
  { to: "/fm", label: "FM Radio" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const allNavLinks = [...primaryLinks, ...moreLinks];

// Admin-only shortcut to the coworking (study area) billing calculator
const STUDY_AREA_PATH = "/admin?tab=coworking";

const homeSections = [
  { id: "gallery", label: "Gallery" },
  { id: "pcc", label: "PCC" },
  { id: "testimonials", label: "Reviews" },
  { id: "faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const unfinishedChapters = useUnfinishedAudiobook();
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") return true;
    if (stored === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const moreRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const { user, role, loading: authLoading } = useAuth();
  const { accent, setAccent, speak } = useTTS();
  const dashboardPath = role === "admin" || role === "secretary" ? "/admin" : role === "teacher" ? "/teacher-dashboard" : "/dashboard";
  const showStudyArea = !!user && role === "admin";

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? (window.scrollY / docH) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => { setOpen(false); setMoreOpen(false); }, [location.pathname]);

  // Close "More" dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    setOpen(false);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  }, [isHome, navigate]);

  return (
    <nav aria-label="Main navigation" className={`sticky top-0 z-50 border-b transition-all duration-300 ${
      scrolled
        ? "bg-background/92 glass-morphism border-foreground/15"
        : "bg-background/98 backdrop-blur-md border-foreground/10"
    }`}>
      {/* Scroll progress bar */}
      {scrollProgress > 0 && (
        <div className="absolute bottom-0 left-0 h-[2px] bg-primary transition-none z-50" style={{ width: `${scrollProgress}%` }} />
      )}
      <div dir="ltr" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5 flex-shrink-0 group">
          <motion.img 
            src={logo} 
            alt="The English Club Logo" 
            className="h-10 w-10 flex-shrink-0 object-contain"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 400 }}
          />
          <span className="hidden flex-col leading-none min-[390px]:flex mt-1.5">
            <span className="text-[9px] font-editorial-mono uppercase tracking-[0.22em] text-foreground/60">Est. 2019</span>
            <span className="text-lg font-bold text-foreground font-display tracking-tight whitespace-nowrap group-hover:text-primary transition-colors duration-200 mt-0.5">
              The English Club
            </span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-0 xl:flex" aria-label="Site sections">
          {primaryLinks.map((l) => {
            const isActive = location.pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className="group relative px-3 py-3 font-editorial-mono text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-200"
              >
                <span className={isActive ? "text-primary" : "text-foreground/65 group-hover:text-foreground"}>
                  {l.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute left-2 right-2 -bottom-0.5 h-[2px] bg-primary"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          {/* More dropdown */}
          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className={`relative flex items-center gap-1 px-2 py-2 text-[11px] font-editorial-mono uppercase tracking-[0.15em] font-semibold transition-all duration-200 ${
                moreLinks.some(l => location.pathname === l.to) ? "text-primary" : "text-foreground/65 hover:text-foreground"
              }`}
            >
              More <ChevronDown className={`h-3.5 w-3.5 transition-transform ${moreOpen ? "rotate-180" : ""}`} />
              {moreLinks.some(l => location.pathname === l.to) && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute left-2 right-2 -bottom-0.5 h-[2px] bg-primary"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full z-50 mt-2 grid w-[min(28rem,calc(100vw-2rem))] grid-cols-2 border bg-card p-2 shadow-xl"
                >
                  {moreLinks.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={() => {
                        setMoreOpen(false);
                        if (location.pathname === l.to) {
                          window.dispatchEvent(new CustomEvent("nav:same-page", { detail: l.to }));
                        }
                      }}
                      className={`block min-h-11 px-3 py-3 text-sm font-medium transition-colors ${
                        location.pathname === l.to ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      }`}
                    >
                      {l.label}
                    </Link>
                  ))}
                  {showStudyArea && (
                    <Link
                      to={STUDY_AREA_PATH}
                      onClick={() => setMoreOpen(false)}
                      className="col-span-2 flex min-h-11 items-center gap-2 border border-primary/20 bg-primary/5 px-3 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
                    >
                      <Timer className="h-4 w-4" /> Study Area Calculator
                    </Link>
                  )}
                  <hr className="col-span-2 my-1 border-border/60" />
                  {homeSections.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => { setMoreOpen(false); scrollToSection(s.id); }}
                      className="min-h-11 w-full px-3 py-3 text-left text-sm text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
                    >
                      {s.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop auth buttons */}
        <div className="hidden items-center gap-1 xl:flex">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }))}
            className="h-10 w-10 border text-muted-foreground"
            aria-label="Search courses and tools"
            title="Search"
          >
            <Search className="h-3.5 w-3.5" />
          </Button>
          <StudyReminder />
          {user && (
            <Link
              to="/messages"
              className="relative hidden h-10 w-10 items-center justify-center border bg-muted/50 text-foreground transition-colors hover:border-primary/30 hover:text-primary 2xl:flex"
              aria-label="Messages"
              title="Messages"
            >
              <MessageCircle className="h-4 w-4" />
            </Link>
          )}
          {user && <NotificationBell />}
          <span className="hidden 2xl:inline-flex"><SoundToggle /></span>

          <button
            onClick={() => {
              const next = accent === "us" ? "uk" : "us";
              setAccent(next);
              speak(next === "uk" ? "British accent selected" : "American accent selected", undefined, 0.95, next);
            }}
            className="hidden h-10 items-center gap-1 border bg-muted/50 px-2.5 text-[11px] font-semibold text-foreground transition-colors hover:border-primary/30 hover:text-primary 2xl:flex"
            aria-label="Toggle voice accent"
            title={accent === "us" ? "Voice: American — click for British" : "Voice: British — click for American"}
          >
            <span>{accent === "us" ? "🇺🇸" : "🇬🇧"}</span>
            <span className="uppercase">{accent === "us" ? "US" : "UK"}</span>
          </button>
          <motion.button
            onClick={() => setDark(!dark)}
            className="flex h-10 w-10 items-center justify-center text-foreground transition-colors hover:bg-muted/50 hover:text-primary"
            aria-label="Toggle dark mode"
            whileTap={{ scale: 0.9, rotate: 180 }}
            transition={{ duration: 0.3 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={dark ? "sun" : "moon"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
          {authLoading ? (
            <div className="flex items-center gap-2">
              <Skeleton className="h-8 w-24 rounded-full" />
              <Skeleton className="h-8 w-20 rounded-full" />
            </div>
          ) : user ? (
            <>
               <Button asChild variant="ghost" size="sm" className="gap-1.5 hover:bg-primary/8 hover:text-primary transition-colors">
                <Link to={dashboardPath} aria-label="Open dashboard">
                  <User className="h-4 w-4" />
                  <span className="max-w-[80px] truncate">{user.email?.split("@")[0]}</span>
                </Link>
              </Button>
               <Button variant="outline" size="icon" className="h-9 w-9 hover:border-destructive/30 hover:text-destructive hover:bg-destructive/5 transition-colors" onClick={handleLogout} aria-label="Log out" title="Log out">
                 <LogOut className="h-3.5 w-3.5" />
              </Button>
            </>
          ) : (
            <>
              <Link to="/signup">
                 <Button size="sm" className="px-4 font-semibold shadow-sm transition-all duration-200">
                   Join
                </Button>
              </Link>
              <Link to="/login">
                 <Button variant="outline" size="sm" className="px-4 font-semibold transition-all duration-200">
                  Log In
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-1.5 xl:hidden">
          {user && <NotificationBell />}
          <button
            onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }))}
            className="flex h-11 w-11 items-center justify-center border bg-muted/50 text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
            aria-label="Search courses and tools"
          >
            <Search className="h-4 w-4" />
          </button>
          <motion.button
            className="flex h-11 w-11 items-center justify-center text-foreground transition-colors hover:bg-muted/50"
            onClick={() => setOpen(!open)}
            whileTap={{ scale: 0.9 }}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={open ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
          <div
            onClickCapture={(event) => {
              const target = event.target as HTMLElement;
              if (target.closest("a[href]")) setOpen(false);
            }}
            className="overflow-hidden border-t bg-card/98 backdrop-blur-xl xl:hidden"
          >
             <div className="mx-auto flex max-h-[calc(100dvh-4.5rem)] max-w-2xl flex-col gap-1 overflow-y-auto overscroll-contain p-3 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:p-4">
              <button
                onClick={() => {
                  setOpen(false);
                  window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }));
                }}
                 className="mb-2 flex min-h-12 items-center gap-3 border bg-muted/50 px-4 py-3 text-left text-sm font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
              >
                <Search className="h-4 w-4 shrink-0" />
                <span className="flex-1">Search courses, lessons and tools</span>
                <span className="rounded-md border bg-background px-1.5 py-0.5 text-[10px]">⌘K</span>
              </button>
              {allNavLinks.map((l) => (
                <div key={l.to}>
                  <Link
                    to={l.to}
                    onClick={() => {
                      setOpen(false);
                      if (location.pathname === l.to) {
                        window.dispatchEvent(new CustomEvent("nav:same-page", { detail: l.to }));
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                     className={`flex min-h-12 items-center justify-between px-4 py-3 text-sm font-medium transition-colors ${
                      location.pathname === l.to ? "bg-primary/10 text-primary font-semibold" : "text-muted-foreground hover:bg-muted/50 active:bg-muted"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {l.label}
                      {l.to === "/library" && unfinishedChapters > 0 && (
                        <span
                          className="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold tabular-nums"
                          title={`${unfinishedChapters} unfinished chapter${unfinishedChapters === 1 ? "" : "s"}`}
                        >
                          {unfinishedChapters > 99 ? "99+" : unfinishedChapters}
                        </span>
                      )}
                    </span>
                    {location.pathname === l.to && <div className="h-1.5 w-1.5 rounded-full bg-primary" />}
                  </Link>
                </div>
              ))}
              {showStudyArea && (
                <Link
                  to={STUDY_AREA_PATH}
                  onClick={() => setOpen(false)}
                  className="mt-1 flex min-h-12 items-center gap-2 border border-primary/20 bg-primary/5 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10 active:bg-primary/15"
                >
                  <Timer className="h-4 w-4" /> Study Area Calculator
                </Link>
              )}
              <hr className="my-2 border-border/60" />
              <p className="px-4 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">Jump to</p>
              <div className="grid grid-cols-2 gap-1">
                {homeSections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => scrollToSection(s.id)}
                     className="min-h-11 px-4 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/50 active:bg-muted"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <hr className="my-2 border-border/60" />
              <button
                onClick={() => setDark(!dark)}
                className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-muted/50 transition-colors"
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {dark ? "Light Mode" : "Dark Mode"}
              </button>
              {authLoading ? (
                <div className="space-y-2 mt-2">
                  <Skeleton className="h-11 w-full rounded-xl" />
                  <Skeleton className="h-11 w-full rounded-xl" />
                </div>
              ) : user ? (
                <div className="mt-2 space-y-2">
                  <Button asChild size="sm" className="w-full rounded-xl font-semibold gap-1.5 h-11">
                    <Link to={dashboardPath} onClick={() => setOpen(false)}>
                      <User className="h-4 w-4" /> Dashboard
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="w-full rounded-xl font-semibold gap-1 h-11 hover:border-destructive/30 hover:text-destructive" onClick={() => { setOpen(false); handleLogout(); }}>
                    <LogOut className="h-3.5 w-3.5" /> Logout
                  </Button>
                </div>
              ) : (
                <div className="mt-2 space-y-2">
                  <Link to="/signup" onClick={() => setOpen(false)}>
                    <Button size="sm" className="w-full rounded-xl font-semibold h-11">Sign Up Free</Button>
                  </Link>
                  <Link to="/login" onClick={() => setOpen(false)}>
                    <Button variant="outline" size="sm" className="w-full rounded-xl font-semibold h-11">Log In</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
      )}
    </nav>
  );
}
