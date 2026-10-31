import { Facebook } from "lucide-react";
import PhotoGallery from "@/components/PhotoGallery";
import { FACEBOOK_URL } from "@/lib/social";

interface Props {
  title?: string;
  titleAr?: string;
  compact?: boolean;
}

/**
 * Club photos section: a follow-us card for the Facebook page plus the staff-managed
 * photo gallery shown as one swipeable row. (Facebook blocks its timeline embed for
 * logged-out visitors, so the photos themselves come from the gallery that staff keep
 * up to date.)
 */
export default function FacebookFeed({
  title = "Latest from our Facebook",
  titleAr = "أحدث الصور من صفحتنا على فيسبوك",
  compact = false,
}: Props) {
  return (
    <section className={compact ? "py-6" : "border-b bg-background py-10 md:py-14"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">{title}</h2>
            <p dir="rtl" className="mt-1 text-sm text-muted-foreground">{titleAr}</p>
          </div>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            <Facebook className="h-4 w-4" /> Follow us · تابعنا
          </a>
        </div>
        <PhotoGallery limit={10} variant="strip" />
      </div>
    </section>
  );
}
