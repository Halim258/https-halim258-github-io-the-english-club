import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageTransition from "./PageTransition";
import ScrollToTop from "./ScrollToTop";
import ScrollToTopOnNavigate from "./ScrollToTopOnNavigate";
import Breadcrumbs from "./Breadcrumbs";
import GlobalSearch from "./GlobalSearch";
import MobileBottomNav from "./MobileBottomNav";
import PhonePrompt from "./PhonePrompt";
import TeacherProfilePrompt from "./TeacherProfilePrompt";
import PageErrorBoundary from "./PageErrorBoundary";
import { Suspense } from "react";

const Loading = () => (
  <div className="flex min-h-[60vh] items-center justify-center" role="status">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
  </div>
);

const lessonRoutePatterns = [
  /^\/courses\/(?!category\/)[^/]+\/(?!test$)[^/]+/,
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
        <PageErrorBoundary resetKey={pathname}>
          <Suspense fallback={<Loading />}>
            <Outlet />
          </Suspense>
        </PageErrorBoundary>
      </>
    );
  }

  const showBreadcrumbs = pathname !== "/" && pathname !== "/login" && pathname !== "/signup";

  return (
    <div className="flex min-h-dvh min-w-0 flex-col overflow-x-clip">
      <ScrollToTopOnNavigate />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <GlobalSearch />
      <PhonePrompt />
      <TeacherProfilePrompt />
      {showBreadcrumbs && <Breadcrumbs />}
      <main id="main-content" className="min-w-0 flex-1 pb-mobile-nav md:pb-0">
        {/* Enter-only transition: an exit animation ("wait" mode) can stall and
            leave the old page on screen, so links looked like they did nothing. */}
        <PageTransition key={pathname}>
          <PageErrorBoundary resetKey={pathname}>
            <Suspense fallback={<Loading />}>
              <Outlet />
            </Suspense>
          </PageErrorBoundary>
        </PageTransition>
      </main>
      <ScrollToTop />
      <Footer />
      <MobileBottomNav />
    </div>
  );
}

