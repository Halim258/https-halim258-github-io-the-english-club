import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FadeInUp } from "@/components/AnimatedSection";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "What levels do you offer?",
    a: "Our English learning pathway covers beginner to advanced levels, with course content and lesson counts varying by program.",
  },
  {
    q: "Can I learn online or do I need to visit in person?",
    a: "Both. You can learn online from anywhere or attend in-person classes at our Alexandria centre. You can also request a teacher-led lesson tailored to your level and goals.",
  },
  {
    q: "What is the PCC Competition?",
    a: "PCC (Presentation Course & Competition) is our flagship program that trains students in public speaking and presentation skills, culminating in team-based competitive events with medals and certificates.",
  },
  {
    q: "How do I book a teacher?",
    a: "Use the Book a Class option or contact us on WhatsApp. Our team can help you choose a suitable teacher and learning plan.",
  },
  {
    q: "Is the platform free to use?",
    a: "Create an account to get started. Access to courses and learning features may depend on your account approval or membership. Contact us to ask about available plans and teacher-led sessions.",
  },
  {
    q: "What age groups do you teach?",
    a: "We teach students of all ages — from young learners to adults. Our curriculum is adapted to suit different age groups and learning objectives.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="py-20">
      <div className="container mx-auto px-4">
        <FadeInUp>
          <div className="flex items-center justify-center gap-2 mb-2">
            <HelpCircle className="h-4 w-4 text-primary" />
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-primary">FAQ</p>
          </div>
          <h2 className="text-center text-2xl md:text-3xl font-bold font-display">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-muted-foreground">
            Everything you need to know about learning with The English Club.
          </p>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <div className="mx-auto mt-10 max-w-2xl">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="rounded-xl border bg-card px-6 shadow-soft"
                >
                  <AccordionTrigger className="text-left text-sm font-semibold font-display hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
