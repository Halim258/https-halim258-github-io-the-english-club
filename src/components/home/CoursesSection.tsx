import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeInUp, staggerContainer, staggerItem } from "@/components/AnimatedSection";
import { categories } from "@/data/course-categories";

export default function CoursesSection() {

  return (
    <section id="courses" className="bg-background py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeInUp>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Complete course catalogue</h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                English and other language pathways, from foundational skills to exam preparation and professional communication.
              </p>
            </div>
            <Button asChild className="shrink-0 self-start md:self-auto">
              <Link to="/courses">
                View full course catalogue <ArrowRight className="rtl:rotate-180" />
              </Link>
            </Button>
          </div>
        </FadeInUp>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-3"
        >
          {categories.map((cat) => (
            <motion.div key={cat.title} variants={staggerItem}>
              <Link
                to={`/courses/category/${cat.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary/40"
              >
                {/* Category image */}
                <div className="h-36 overflow-hidden bg-muted">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <cat.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-foreground group-hover:text-primary">{cat.title}</h3>
                      <p className="text-sm text-muted-foreground">{cat.courses.length} courses</p>
                    </div>
                  </div>
                  <ul className="mt-4 flex-1 space-y-1.5 border-t pt-4">
                    {cat.courses.slice(0, 4).map((course) => (
                      <li key={course.name} className="text-sm text-muted-foreground">
                        {course.name}
                      </li>
                    ))}
                    {cat.courses.length > 4 && (
                      <li className="text-sm font-medium text-primary">+{cat.courses.length - 4} more</li>
                    )}
                  </ul>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
