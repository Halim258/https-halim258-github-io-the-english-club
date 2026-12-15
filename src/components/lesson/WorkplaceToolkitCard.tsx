import { useState } from "react";
import { BriefcaseBusiness, CheckCircle2, ClipboardCheck, Lightbulb, Mail, MessageSquare, Phone, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { WorkplaceToolkit } from "@/data/customer-service-workplace";

type Channel = "phone" | "email" | "chat";

const channelMeta: Record<Channel, { label: string; icon: typeof Phone }> = {
  phone: { label: "Phone", icon: Phone },
  email: { label: "Email", icon: Mail },
  chat: { label: "Chat", icon: MessageSquare },
};

export default function WorkplaceToolkitCard({
  lessonNumber,
  toolkit,
}: {
  lessonNumber: number;
  toolkit: WorkplaceToolkit;
}) {
  const [channel, setChannel] = useState<Channel>("phone");
  const ChannelIcon = channelMeta[channel].icon;

  return (
    <div className="mx-auto flex w-full max-w-xl items-center justify-center px-4 py-3">
      <article className="w-full overflow-y-auto rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-3 border-b border-border pb-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BriefcaseBusiness className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">Workplace toolkit · Lesson {lessonNumber}</p>
            <h2 className="mt-0.5 text-lg font-semibold text-foreground">Use it on the job</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Study the goal, practise the phrases, then use them in the role-play.</p>
          </div>
        </div>

        <section className="mt-4 rounded-lg bg-primary/5 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <ClipboardCheck className="h-4 w-4 text-primary" />
            By the end of this lesson, you can…
          </div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {toolkit.objectives.map((objective) => (
              <li key={objective} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {objective}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-foreground">Phrase bank</h3>
            <div className="flex gap-1 rounded-lg bg-muted p-1" role="tablist" aria-label="Workplace phrase channels">
              {(Object.keys(channelMeta) as Channel[]).map((item) => {
                const Icon = channelMeta[item].icon;
                return (
                  <Button
                    key={item}
                    type="button"
                    size="sm"
                    variant={channel === item ? "default" : "ghost"}
                    className="h-10 gap-1.5 px-3 text-sm"
                    onClick={() => setChannel(item)}
                    role="tab"
                    aria-selected={channel === item}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {channelMeta[item].label}
                  </Button>
                );
              })}
            </div>
          </div>
          <div className="mt-2 rounded-lg border border-border p-3">
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
              <ChannelIcon className="h-4 w-4" />
              {channelMeta[channel].label} language
            </div>
            <ul className="grid gap-2">
              {toolkit.phrases[channel].map((phrase) => (
                <li key={phrase} className="rounded-lg bg-muted/60 px-3 py-2 text-base leading-relaxed text-foreground">“{phrase}”</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-success/25 bg-success/5 p-3">
            <p className="flex items-center gap-2 text-sm font-semibold text-success"><CheckCircle2 className="h-4 w-4" /> Do this</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{toolkit.doThis}</p>
          </div>
          <div className="rounded-lg border border-destructive/25 bg-destructive/5 p-3">
            <p className="flex items-center gap-2 text-sm font-semibold text-destructive"><ShieldAlert className="h-4 w-4" /> Avoid this</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{toolkit.avoidThis}</p>
          </div>
        </div>

        <div className="mt-3 flex items-start gap-2 rounded-lg bg-muted/60 p-3">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p className="text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">On-the-job tip: </span>{toolkit.tip}</p>
        </div>
      </article>
    </div>
  );
}
