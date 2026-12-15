import { MapPin, Clock, Phone, MessageCircle, Facebook, Instagram } from "lucide-react";
import { FadeInUp } from "@/components/AnimatedSection";
import { getWhatsAppUrl, openWhatsAppUrl } from "@/lib/whatsapp";
import { SOCIAL_LINKS } from "@/lib/social";

const WHATSAPP_URL = getWhatsAppUrl();

export default function LocationSection() {
  return (
    <section className="border-y bg-card py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeInUp className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Visit us in Alexandria</h2>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <div className="mt-10 grid overflow-hidden rounded-xl border bg-background md:mt-12 md:grid-cols-3 md:divide-x">
            <div className="border-b p-6 md:border-b-0">
              <h3 className="flex items-center gap-2 text-base font-semibold">
                <MapPin className="h-4 w-4 text-primary" />
                Our address
              </h3>
              <p className="mt-3 text-base leading-7 text-foreground">
                عنوانا البطاش بيانكي فوق سوبر ماركت اولاد العدل ٢
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Al-Batash, Bianchi — above Awlad Al-Adl 2 Supermarket
              </p>
            </div>

            <div className="border-b p-6 md:border-b-0">
              <h3 className="flex items-center gap-2 text-base font-semibold">
                <Clock className="h-4 w-4 text-primary" />
                Working hours
              </h3>
              <dl className="mt-3 space-y-1.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Sat – Thu</dt>
                  <dd className="font-medium text-foreground">10 AM – 9 PM</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Friday</dt>
                  <dd className="font-medium text-foreground">Closed</dd>
                </div>
              </dl>
            </div>

            <div className="p-6">
              <h3 className="flex items-center gap-2 text-base font-semibold">
                <Phone className="h-4 w-4 text-primary" />
                Get in touch
              </h3>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => openWhatsAppUrl(WHATSAPP_URL, event)}
                className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp us
              </a>
              <div className="mt-3 flex items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`The English Club on ${social.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {social.key === "facebook" ? (
                      <Facebook className="h-4 w-4" />
                    ) : (
                      <Instagram className="h-4 w-4" />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
