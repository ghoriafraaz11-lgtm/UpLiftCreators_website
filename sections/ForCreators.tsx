"use client";

import {
  DollarSign,
  Handshake,
  Target,
  Shield,
  type LucideIcon,
} from "lucide-react";
import { CREATOR_BENEFITS } from "@/lib/constants";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  DollarSign,
  Handshake,
  Target,
  Shield,
};

export function ForCreators() {
  return (
    <section id="creators" className="relative py-24 sm:py-32" aria-label="For Creators">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="For Creators"
          title="Get Brand Deals, No Upfront Cost"
          description="We find and negotiate sponsorships on your behalf. You only pay when you get paid."
        />

        <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CREATOR_BENEFITS.map((benefit, i) => {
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
            How we're different
          </h3>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Most agencies charge monthly retainers regardless of results. We don't. 
            We work on commission because we believe in earning our keep. If we don't 
            secure brand deals for you, we don't get paid. It's that simple.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button
              variant="primary"
              size="lg"
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Apply Now
              <ArrowUpRight size={18} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
