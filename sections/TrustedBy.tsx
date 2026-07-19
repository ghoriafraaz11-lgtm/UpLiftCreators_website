"use client";

import { motion } from "framer-motion";
import { TRUSTED_CREATORS } from "@/lib/constants";

export function TrustedBy() {
  return (
    <section className="relative border-y border-border bg-surface/50 py-16" aria-label="Trusted by">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center text-sm font-medium text-muted"
        >
          Trusted by growing creators and brands
        </motion.p>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {TRUSTED_CREATORS.map((creator, i) => (
            <motion.div
              key={creator.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group flex items-center gap-3 rounded-2xl border border-border bg-white/[0.02] px-5 py-3 transition-all duration-300 hover:border-border-hover hover:bg-white/[0.05]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-white/10 to-white/5 text-xs font-bold text-foreground transition-transform duration-300 group-hover:scale-105">
                {creator.initials}
              </div>
              <span className="text-sm font-medium text-muted transition-colors group-hover:text-foreground">
                {creator.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
