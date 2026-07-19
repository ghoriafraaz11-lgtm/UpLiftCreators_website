"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Building2, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GradientGlow } from "@/components/ui/GradientGlow";

export function FinalCTA() {
  const [formType, setFormType] = useState<"creator" | "brand">("creator");

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-label="Contact"
    >
      <GradientGlow variant="cta" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Let's Work Together
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">
            Whether you're a creator looking for brand deals or a brand seeking the right creators, we'd love to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-3xl"
        >
          <div className="mb-8 flex justify-center gap-4">
            <button
              onClick={() => setFormType("creator")}
              className={`flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all ${
                formType === "creator"
                  ? "bg-white text-background"
                  : "border border-border bg-white/5 text-muted hover:bg-white/10"
              }`}
            >
              <User size={18} />
              I'm a Creator
            </button>
            <button
              onClick={() => setFormType("brand")}
              className={`flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all ${
                formType === "brand"
                  ? "bg-white text-background"
                  : "border border-border bg-white/5 text-muted hover:bg-white/10"
              }`}
            >
              <Building2 size={18} />
              I'm a Brand
            </button>
          </div>

          <div className="rounded-3xl border border-border bg-white/[0.02] p-8 backdrop-blur-sm lg:p-12">
            {formType === "creator" ? (
              <form className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Channel Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your channel name"
                      className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Platform
                    </label>
                    <select className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover">
                      <option value="">Select platform</option>
                      <option value="youtube">YouTube</option>
                      <option value="instagram">Instagram</option>
                      <option value="both">Both</option>
                    </select>
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Niche
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., tech tutorials, editing tips"
                      className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Follower Count
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 50K subscribers"
                      className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Tell us about your content
                  </label>
                  <textarea
                    rows={4}
                    placeholder="What do you create? What's your audience like?"
                    className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover resize-none"
                  />
                </div>
                <Button variant="primary" size="lg" className="w-full">
                  <Send size={18} className="mr-2" />
                  Submit Application
                </Button>
              </form>
            ) : (
              <form className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your company"
                      className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Industry
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., SaaS, e-commerce"
                      className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Campaign Goals
                  </label>
                  <textarea
                    rows={4}
                    placeholder="What are you hoping to achieve? What's your budget range?"
                    className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover resize-none"
                  />
                </div>
                <Button variant="primary" size="lg" className="w-full">
                  <Send size={18} className="mr-2" />
                  Start Partnership
                </Button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
