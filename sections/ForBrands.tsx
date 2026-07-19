"use client";

import {
  Users,
  Zap,
  LineChart,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";
import { BRAND_BENEFITS } from "@/lib/constants";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Users,
  Zap,
  LineChart,
  MessageSquare,
};

export function ForBrands() {
  return (
    <section id="brands" className="relative bg-surface/50 py-24 sm:py-32" aria-label="For Brands">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="For Brands"
          title="Connect with the Right Creators"
          description="Find vetted YouTube and Instagram creators who align with your brand values and campaign goals."
        />

        <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND_BENEFITS.map((benefit, i) => {
            const Icon = iconMap[benefit.icon];
            return (
              <GlassCard key={benefit.title} delay={i * 0.1}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-white/5 transition-colors duration-300 group-hover:bg-white/10">
                  {Icon && <Icon size={22} className="text-foreground" />}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {benefit.description}
                </p>
              </GlassCard>
            );
          })}
        </div>

        <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-white/[0.02] p-8 backdrop-blur-sm lg:p-12">
          <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
            Quality over quantity
          </h3>
          <p className="mt-4 text-base leading-relaxed text-muted">
            We don't just find creators — we find the right creators. Our network 
            specializes in editing/tutorial and tech niches with highly engaged 
            audiences. Tell us your campaign goals, budget, and target audience, 
            and we'll surface creators who actually move the needle.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button
              variant="primary"
              size="lg"
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Start a Campaign
              <ArrowUpRight size={18} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
