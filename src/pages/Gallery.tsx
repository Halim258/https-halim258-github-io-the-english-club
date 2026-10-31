import { Facebook } from "lucide-react";
import PhotoGallery from "@/components/PhotoGallery";
import { FACEBOOK_URL } from "@/lib/social";

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="border-b bg-card py-10 text-center">
        <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Club Gallery</h1>
        <p dir="rtl" className="mt-2 text-muted-foreground">معرض صور النادي — أنشطة وفعاليات النادي</p>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PhotoGallery limit={60} columns={4} />
        <div className="mt-8 text-center">
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            <Facebook className="h-4 w-4" /> More on our Facebook page · المزيد على صفحتنا
          </a>
        </div>
      </div>
    </div>
  );
}
