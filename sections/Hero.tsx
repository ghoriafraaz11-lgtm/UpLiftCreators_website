"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, User, Building2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GradientGlow } from "@/components/ui/GradientGlow";
import { ParticlesBackground } from "@/components/ui/ParticlesBackground";
import { HeroMockup } from "@/components/ui/HeroMockup";
import { SITE } from "@/lib/constants";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
      aria-label="Hero"
    >
      <GradientGlow variant="hero" />
      <ParticlesBackground />

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
              Commission-only model — we only earn when you earn
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              {SITE.tagline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-6 text-base leading-relaxed text-muted sm:text-lg lg:text-xl"
            >
              We connect YouTube and Instagram creators with brand sponsorships. 
              No upfront costs for creators — we negotiate deals, handle contracts, 
              and only earn when you get paid.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={() =>
                  document.getElementById("creators")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <User size={18} className="mr-2" />
                Apply as a Creator
                <ArrowUpRight size={18} className="ml-2" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() =>
                  document.getElementById("brands")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <Building2 size={18} className="mr-2" />
                Partner as a Brand
                <ArrowUpRight size={18} className="ml-2" />
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-6 text-sm text-muted"
            >
              Specializing in editing/tutorial and tech niches · Expanding to more
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none"
          >
            <HeroMockup />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1.5"
        >
          <motion.div className="h-2 w-1 rounded-full bg-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
