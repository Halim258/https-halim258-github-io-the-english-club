import { Link, useLocation } from "react-router-dom";
import { BookOpen, Home, Trophy, User, Brain } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";

const navItems = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/courses", icon: BookOpen, label: "Courses" },
  { to: "/ai-tutor", icon: Brain, label: "AI Tutor" },
  { to: "/leaderboard", icon: Trophy, label: "Board" },
  { to: "/dashboard", icon: User, label: "Profile" },
];

export default function MobileBottomNav() {
  const { pathname } = useLocation();
  const { user, role } = useAuth();

  if (!user) return null;

  // Don't show on lesson/slide pages
  if (pathname.includes("/slides") || pathname.includes("/admin") || pathname.includes("/teacher")) return null;

  const dashboardPath = role === "admin" || role === "secretary" ? "/admin" : role === "teacher" ? "/teacher-dashboard" : "/dashboard";
  const items = navItems.map((item) => item.to === "/dashboard" ? { ...item, to: role === "student" ? "/student-portal" : dashboardPath, label: role === "student" ? "Portal" : item.label } : item);

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-foreground/15 bg-secondary text-secondary-foreground shadow-2xl md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="mx-auto grid h-[4.5rem] max-w-lg grid-cols-5 items-stretch px-1 min-[360px]:px-2">
        {items.map(item => {
          const isActive = pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex min-h-14 min-w-0 touch-manipulation flex-col items-center justify-center gap-1 px-0.5 py-2 transition-colors active:bg-secondary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${
                isActive ? "text-primary" : "text-secondary-foreground/55"
              }`}
            >
              <item.icon className="h-[22px] w-[22px]" strokeWidth={isActive ? 2.2 : 1.6} />
              <span
                 className="mobile-compact-label max-w-full truncate font-editorial-mono text-[10px] font-semibold uppercase tracking-[0.04em]"
              >
                {item.label}
              </span>

              {isActive && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute left-1/2 top-1 -translate-x-1/2 h-[3px] w-8 bg-primary"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
