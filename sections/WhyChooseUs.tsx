"use client";

import {
  RefreshCw,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { FEATURES, STATS } from "@/lib/constants";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const iconMap: Record<string, LucideIcon> = {
  Zap,
  RefreshCw,
  Users,
  TrendingUp,
};

export function WhyChooseUs() {
  return (
    <section id="about" className="relative bg-surface/50 py-24 sm:py-32" aria-label="Why choose us">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Why Choose Us"
          title="Built for creators who mean business"
          description="We combine creative excellence with data-driven strategy to deliver content that doesn't just look good — it performs."
        />

        <div className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <GlassCard key={feature.title} delay={i * 0.1}>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/5">
                  {Icon && <Icon size={20} className="text-foreground" />}
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{feature.description}</p>
              </GlassCard>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-8 rounded-3xl border border-border bg-white/[0.02] p-8 backdrop-blur-sm lg:grid-cols-4 lg:p-12">
          {STATS.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
