"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_ITEMS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 sm:py-32" aria-label="Portfolio">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Portfolio"
          title="Work that speaks for itself"
          description="A glimpse into the premium content we create for creators across every niche and platform."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-border bg-surface"
            >
              <div
                className={`relative ${item.aspect} overflow-hidden bg-gradient-to-br ${item.gradient}`}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 transition-transform duration-500 group-hover:scale-105">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-sm">
                    {item.category}
                  </span>
                  <p className="mt-3 text-center text-lg font-bold text-white">
                    {item.title}
                  </p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  <div className="flex w-full items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white/70">{item.category}</p>
                      <p className="text-lg font-bold text-white">{item.title}</p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-background">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
