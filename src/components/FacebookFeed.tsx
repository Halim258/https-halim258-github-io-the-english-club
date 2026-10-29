import { useEffect, useRef, useState } from "react";
import { Facebook } from "lucide-react";
import { FACEBOOK_URL } from "@/lib/social";

interface Props {
  title?: string;
  titleAr?: string;
  height?: number;
  compact?: boolean;
}

/** Live Facebook Page timeline (official Page Plugin) — shows latest posts & photos automatically. */
export default function FacebookFeed({
  title = "Latest from our Facebook",
  titleAr = "أحدث الصور من صفحتنا على فيسبوك",
  height = 600,
  compact = false,
}: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(500);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => setWidth(Math.max(180, Math.min(500, Math.floor(el.clientWidth))));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const src =
    "https://www.facebook.com/plugins/page.php?" +
    new URLSearchParams({
      href: FACEBOOK_URL,
      tabs: "timeline",
      width: String(width),
      height: String(height),
      small_header: "false",
      adapt_container_width: "true",
      hide_cover: "false",
      show_facepile: "true",
    }).toString();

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
        <div ref={box} className="mx-auto flex max-w-[500px] justify-center overflow-hidden rounded-lg border bg-card">
          <iframe
            key={width}
            title="The English Club on Facebook"
            src={src}
            width={width}
            height={height}
            style={{ border: "none", overflow: "hidden" }}
            scrolling="no"
            frameBorder={0}
            allow="encrypted-media; clipboard-write; picture-in-picture; web-share"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
