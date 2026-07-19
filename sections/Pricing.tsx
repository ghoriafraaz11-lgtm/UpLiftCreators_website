"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { PRICING_PLANS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="relative bg-surface/50 py-24 sm:py-32" aria-label="Pricing">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Pricing"
          title="Invest in your growth"
          description="Transparent pricing with no hidden fees. Choose the plan that fits your content goals."
        />

        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: plan.highlighted ? -4 : -8 }}
              className={cn(
                "relative flex flex-col rounded-3xl border p-8 transition-all duration-500",
                plan.highlighted
                  ? "border-white/20 bg-white/[0.06] shadow-glow-lg"
                  : "border-border bg-white/[0.02] hover:border-border-hover hover:bg-white/[0.04]"
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 text-xs font-semibold text-background">
                    <Sparkles size={12} />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-bold tracking-tight text-foreground">
                  {plan.price}
                </span>
                <span className="text-sm text-muted">{plan.period}</span>
              </div>

              <ul className="mb-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted">
                    <Check size={16} className="mt-0.5 shrink-0 text-foreground" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? "primary" : "secondary"}
                size="lg"
                className="w-full"
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
