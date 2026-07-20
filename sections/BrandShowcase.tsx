"use client";

import { motion } from "framer-motion";
import { Building2, ArrowUpRight, Briefcase } from "lucide-react";
import { PARTNER_BRANDS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { scrollToSection } from "@/lib/utils";

export function BrandShowcase() {
  return (
    <section
      id="our-brands"
      className="relative bg-surface/50 py-24 sm:py-32"
      aria-label="Brands We Work With"
    >
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-indigo-500/[0.03] blur-[120px]" />
        <div className="absolute left-1/3 bottom-1/4 h-[400px] w-[400px] rounded-full bg-emerald-500/[0.02] blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Our Brand Partners"
          title="Brands That Trust Us"
          description="We've facilitated successful campaigns with leading brands across tech, education, and SaaS."
        />

        {/* Brand grid */}
        <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNER_BRANDS.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-500 hover:border-border-hover hover:bg-white/[0.06] hover:shadow-card-hover"
            >
              {/* Gradient top accent */}
              <div
                className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${brand.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />

              {/* Hover glow */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative z-10">
                {/* Logo and name */}
                <div className="mb-5 flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${brand.logoGradient} border border-border transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Building2
                      size={24}
                      className="text-foreground opacity-80"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {brand.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                      <Briefcase size={12} />
                      {brand.industry}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed text-muted">
                  {brand.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-5 flex items-center gap-2">
                  <div
                    className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${brand.gradient}`}
                  />
                  <span className="text-xs font-medium text-muted/70">
                    Active Partner
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Infinite scrolling marquee */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative overflow-hidden rounded-3xl border border-border bg-white/[0.02] py-8"
        >
          <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-muted">
            And many more partners across industries
          </p>

          {/* Fade edges */}
          <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-24 bg-gradient-to-r from-surface/80 to-transparent" />
          <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-24 bg-gradient-to-l from-surface/80 to-transparent" />

          <div className="flex animate-[scroll_25s_linear_infinite] gap-12 whitespace-nowrap">
            {[...PARTNER_BRANDS, ...PARTNER_BRANDS, ...PARTNER_BRANDS].map(
              (brand, i) => (
                <span
                  key={`${brand.name}-${i}`}
                  className="inline-flex items-center gap-3 text-lg font-medium text-muted/40"
                >
                  <Building2 size={18} />
                  {brand.name}
                </span>
              )
            )}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Button
            variant="secondary"
            size="lg"
            onClick={() => scrollToSection("contact", "brand")}
          >
            Partner With Us
            <ArrowUpRight size={18} className="ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
