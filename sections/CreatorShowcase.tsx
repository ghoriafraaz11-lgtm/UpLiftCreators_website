"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Youtube, Instagram, Users, Sparkles } from "lucide-react";
import { SHOWCASE_CREATORS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

/* ------------------------------------------------------------------ */
/*  3D Tilt Card                                                       */
/* ------------------------------------------------------------------ */

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  index: number;
  gradient: string;
}

function TiltCard({ children, className = "", index, gradient }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Tilt (max ±15°)
      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;
      setTilt({ rotateX, rotateY });

      // Glare follows the mouse
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      setGlare({ x: glareX, y: glareY, opacity: 0.15 });
    },
    []
  );

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      style={{ perspective: 800 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`relative overflow-hidden rounded-3xl border border-border bg-white/[0.03] backdrop-blur-xl transition-colors duration-500 hover:border-border-hover hover:bg-white/[0.06] ${className}`}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${isHovered ? 1.02 : 1})`,
          transition: isHovered
            ? "transform 0.1s ease-out"
            : "transform 0.5s cubic-bezier(0.25, 0.1, 0.25, 1)",
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {/* Dynamic glare / light reflection */}
        <div
          className="pointer-events-none absolute inset-0 z-20 rounded-3xl"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}), transparent 60%)`,
            transition: isHovered ? "none" : "opacity 0.5s ease",
          }}
        />

        {/* Gradient border glow on hover */}
        <div
          className={`pointer-events-none absolute -inset-[1px] z-0 rounded-3xl bg-gradient-to-br ${gradient} transition-opacity duration-500`}
          style={{ opacity: isHovered ? 0.15 : 0 }}
        />

        {/* Inner content */}
        <div
          className="relative z-10"
          style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}
        >
          {children}
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Creator Showcase Section                                           */
/* ------------------------------------------------------------------ */

export function CreatorShowcase() {
  return (
    <section
      id="our-creators"
      className="relative py-24 sm:py-32"
      aria-label="Our Creators"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-purple-500/[0.03] blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/3 h-[400px] w-[400px] rounded-full bg-blue-500/[0.03] blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Our Creators"
          title="Creators We Represent"
          description="We partner with talented YouTube and Instagram creators across tech, education, and lifestyle niches."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SHOWCASE_CREATORS.map((creator, i) => (
            <TiltCard
              key={creator.name}
              index={i}
              gradient={creator.gradient}
            >
              <div className="p-6">
                {/* Top row: Avatar / Photo + Info + Platform */}
                <div className="mb-5 flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    {/* Creator photo or initials fallback */}
                    <div
                      className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${creator.avatarGradient} transition-transform duration-300`}
                      style={{ transform: "translateZ(30px)" }}
                    >
                      {creator.photo ? (
                        <Image
                          src={creator.photo}
                          alt={creator.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      ) : (
                        <span className="text-xl font-bold text-foreground">
                          {creator.name
                            .split(" ")
                            .map((w) => w[0])
                            .join("")
                            .slice(0, 2)}
                        </span>
                      )}

                      {/* Gradient ring on hover */}
                      <div
                        className={`pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-br ${creator.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-30`}
                        style={{ zIndex: -1 }}
                      />
                    </div>

                    <div>
                      <h3
                        className="text-base font-semibold text-foreground"
                        style={{ transform: "translateZ(25px)" }}
                      >
                        {creator.name}
                      </h3>
                      <p
                        className="text-sm text-muted"
                        style={{ transform: "translateZ(20px)" }}
                      >
                        {creator.handle}
                      </p>
                    </div>
                  </div>

                  {/* Platform icon with 3D float */}
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${creator.avatarGradient} border border-border`}
                    style={{ transform: "translateZ(40px)" }}
                  >
                    {creator.platform === "YouTube" ? (
                      <Youtube size={18} className="text-red-400" />
                    ) : (
                      <Instagram size={18} className="text-pink-400" />
                    )}
                  </div>
                </div>

                {/* Tags with depth */}
                <div
                  className="mb-4 flex flex-wrap items-center gap-2"
                  style={{ transform: "translateZ(15px)" }}
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/5 px-3 py-1 text-xs font-medium text-muted">
                    <Sparkles size={12} />
                    {creator.niche}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/5 px-3 py-1 text-xs font-medium text-muted">
                    <Users size={12} />
                    {creator.subscribers}
                  </span>
                </div>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed text-muted"
                  style={{ transform: "translateZ(10px)" }}
                >
                  {creator.description}
                </p>

                {/* Bottom accent */}
                <div
                  className="mt-5 flex items-center gap-2"
                  style={{ transform: "translateZ(5px)" }}
                >
                  <div
                    className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${creator.gradient}`}
                  />
                  <span className="text-xs font-medium text-muted/70">
                    {creator.platform} Creator
                  </span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
