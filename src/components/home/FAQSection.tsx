import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FadeInUp } from "@/components/AnimatedSection";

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
    <section id="faq" className="bg-background py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <FadeInUp className="lg:col-span-4">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Frequently asked questions</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Everything you need to know about learning with The English Club.
          </p>
        </FadeInUp>

        <FadeInUp delay={0.1} className="lg:col-span-8">
          <Accordion type="single" collapsible className="border-t">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="gap-4 py-5 text-start text-base font-semibold hover:text-primary hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pe-8 text-base leading-7 text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeInUp>
      </div>
    </section>
  );
}
