import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeInUp } from "@/components/AnimatedSection";
import { useAuth } from "@/hooks/useAuth";

const steps = [
  {
    title: "The Diagnostic",
    desc: "Identify nuanced gaps in grammar, syntax, and cultural idiom through our bespoke placement assessment.",
    to: "/placement-test",
    cta: "Take the test",
  },
  {
    title: "The Curriculum",
    desc: "Pick from 40+ Cambridge-aligned courses — grammar, speaking, business English & professional tracks.",
    to: "/courses",
    cta: "Browse courses",
  },
  {
    title: "The Immersive",
    desc: "Refine fluency with AI-powered speaking practice, pronunciation tools, and live sessions.",
    to: "/practice",
    cta: "Practice now",
  },
  {
    title: "The Mastery",
    desc: "Earn XP, climb the leaderboard, and receive certificates that validate your progress.",
    to: "/dashboard",
    cta: "View dashboard",
  },
  {
    title: "The Listening Room",
    desc: "Immerse yourself daily in live English radio — news, talk shows, music and learning channels.",
    to: "/fm",
    cta: "Listen live",
  },
];

/**
 * The five-step learning path, shown on the home page beside Word of the Day.
 * Renders without its own section wrapper: the page provides the band and container.
 */
export default function LearningGuide() {
  const { user, loading } = useAuth();

  return (
    <div>
      <FadeInUp className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">The pathway to mastery</h2>
        <p className="mt-3 text-base leading-7 text-muted-foreground">
          A structured journey from foundational accuracy to confident, nuanced English.
        </p>
      </FadeInUp>

      <ol className="mt-8 divide-y border-y md:mt-10">
        {steps.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <Link
              to={!loading && !user && step.to !== "/placement-test" ? "/signup" : step.to}
              className="group grid grid-cols-[2.5rem_1fr] gap-x-4 py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:items-center"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold text-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                {i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{step.desc}</p>
              </div>
              <span className="col-start-2 mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary sm:col-start-3 sm:mt-0 sm:ps-4">
                {step.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
              </span>
            </Link>
          </motion.li>
        ))}
      </ol>

      {/* Quick-start CTA */}
      {!loading && !user && (
        <div className="mt-8">
          <Button asChild>
            <Link to="/signup">
              Create free account <ArrowRight className="rtl:rotate-180" />
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
