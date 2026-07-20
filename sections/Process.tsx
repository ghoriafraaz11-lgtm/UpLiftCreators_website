"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Process() {
  return (
    <section id="process" className="relative bg-surface/50 py-24 sm:py-32" aria-label="Our process">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="How It Works"
          title="From First Contact to Successful Campaign"
          description="Our straightforward process connects creators with brands and ensures smooth, successful partnerships."
        />

        <div className="relative">
          <div
            className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent lg:left-1/2 lg:block lg:-translate-x-px"
            aria-hidden="true"
          />

          <div className="space-y-12 lg:space-y-0">
            {PROCESS_STEPS.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className={`relative flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-0 ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className={`lg:w-1/2 ${isEven ? "lg:pr-16 lg:text-right" : "lg:pl-16"}`}>
                    <span className="mb-2 inline-block text-xs font-bold tracking-widest text-muted">
                      STEP {step.step}
                    </span>
                    <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                      {step.description}
                    </p>
                  </div>

                  <div className="absolute left-8 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white bg-background lg:left-1/2 lg:block" />

                  <div className="hidden lg:block lg:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
