import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageTransition from "./PageTransition";
import ScrollToTop from "./ScrollToTop";
import ScrollToTopOnNavigate from "./ScrollToTopOnNavigate";
import Breadcrumbs from "./Breadcrumbs";
import GlobalSearch from "./GlobalSearch";
import MobileBottomNav from "./MobileBottomNav";
import PhonePrompt from "./PhonePrompt";

const lessonRoutePatterns = [
  /^\/courses\/[^/]+\/[^/]+/,
  /^\/courses\/kids$/,
  /^\/courses\/stories$/,
  /^\/courses\/movies$/,
];

export default function Layout() {
  const { pathname } = useLocation();
  const isCertificate = /^\/courses\/[^/]+\/certificate$/.test(pathname);
  const isInLesson = !isCertificate && lessonRoutePatterns.some((p) => p.test(pathname));

  if (isInLesson) {
    return (
      <>
        <ScrollToTopOnNavigate />
        <Outlet />
      </>
    );
  }

  const showBreadcrumbs = pathname !== "/" && pathname !== "/login" && pathname !== "/signup";

  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTopOnNavigate />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <GlobalSearch />
      <PhonePrompt />
      {showBreadcrumbs && <Breadcrumbs />}
      <main id="main-content" className="flex-1 pb-mobile-nav md:pb-0">
        {/* Enter-only transition: an exit animation ("wait" mode) can stall and
            leave the old page on screen, so links looked like they did nothing. */}
        <PageTransition key={pathname}>
          <Outlet />
        </PageTransition>
      </main>
      <ScrollToTop />
      <Footer />
      <MobileBottomNav />
    </div>
  );
}

