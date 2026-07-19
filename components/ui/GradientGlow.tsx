"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GradientGlowProps {
  className?: string;
  variant?: "hero" | "cta";
}

export function GradientGlow({ className, variant = "hero" }: GradientGlowProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute rounded-full blur-[120px]",
          variant === "hero" &&
            "left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 bg-gradient-radial from-white/[0.08] via-white/[0.03] to-transparent",
          variant === "cta" &&
            "left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 bg-gradient-radial from-white/[0.1] via-white/[0.04] to-transparent"
        )}
      />
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-1/4 top-1/4 h-[300px] w-[300px] rounded-full bg-white/[0.03] blur-[80px]"
      />
      <motion.div
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-1/4 h-[250px] w-[250px] rounded-full bg-white/[0.02] blur-[60px]"
      />
    </div>
  );
}
