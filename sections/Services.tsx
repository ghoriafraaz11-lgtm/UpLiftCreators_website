"use client";

import {
  Image,
  LineChart,
  Search,
  Share2,
  Smartphone,
  Video,
  type LucideIcon,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap: Record<string, LucideIcon> = {
  Video,
  Smartphone,
  Image,
  LineChart,
  Share2,
  Search,
};

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32" aria-label="Services">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Services"
          title="Everything you need to grow"
          description="From cinematic edits to viral short-form content — we handle every aspect of your content creation pipeline."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <GlassCard key={service.title} delay={i * 0.08}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-white/5 transition-colors duration-300 group-hover:bg-white/10">
                  {Icon && <Icon size={22} className="text-foreground" />}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
