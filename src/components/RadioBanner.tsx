import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Radio, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RadioBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
      className="relative z-20 mx-auto mb-4 max-w-7xl px-5 sm:px-8"
    >
      <Link
        to="/fm"
        aria-label="Listen to live English radio"
        className="relative z-20 block cursor-pointer rounded-xl border bg-card p-4 shadow-sm transition-colors hover:border-primary/40 sm:p-5"
      >
        <div className="pointer-events-none flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Radio className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-primary">Listen &amp; learn</p>
              <p className="mt-0.5 text-base font-semibold text-foreground">
                Live English radio
                <span className="font-normal text-muted-foreground"> — news, talk shows &amp; music</span>
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">18 stations</p>
            </div>
          </div>
          <div className="w-full shrink-0 sm:w-auto">
            <Button variant="outline" className="pointer-events-none w-full px-5 sm:w-auto">
              <Headphones /> Listen
            </Button>
          </div>
        </div>
      </Link>
    </motion.section>
  );
}
