"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Building2, Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GradientGlow } from "@/components/ui/GradientGlow";

export function FinalCTA() {
  const [formType, setFormType] = useState<"creator" | "brand">("creator");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Listen for form type change events from Hero buttons
  useEffect(() => {
    const handleFormTypeChange = (e: CustomEvent<{ type: "creator" | "brand" }>) => {
      setFormType(e.detail.type);
      setSubmitStatus("idle");
    };

    // Check URL params on mount (for direct links)
    const url = new URL(window.location.href);
    const type = url.searchParams.get("type");
    if (type === "creator" || type === "brand") {
      setFormType(type);
      url.searchParams.delete("type");
      window.history.replaceState({}, '', url.toString());
    }

    window.addEventListener("formTypeChange", handleFormTypeChange as EventListener);
    return () => {
      window.removeEventListener("formTypeChange", handleFormTypeChange as EventListener);
    };
  }, []);

  // Creator form state
  const [creatorForm, setCreatorForm] = useState({
    channelName: "",
    platform: "",
    niche: "",
    followerCount: "",
    email: "",
    contentDescription: "",
  });

  // Brand form state
  const [brandForm, setBrandForm] = useState({
    companyName: "",
    industry: "",
    email: "",
    campaignGoals: "",
  });

  const handleCreatorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/submit-creator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(creatorForm),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus("success");
        setCreatorForm({
          channelName: "",
          platform: "",
          niche: "",
          followerCount: "",
          email: "",
          contentDescription: "",
        });
      } else {
        setSubmitStatus("error");
        setErrorMessage(data.error || "Failed to submit application");
      }
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage("An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBrandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/submit-brand", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(brandForm),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus("success");
        setBrandForm({
          companyName: "",
          industry: "",
          email: "",
          campaignGoals: "",
        });
      } else {
        setSubmitStatus("error");
        setErrorMessage(data.error || "Failed to submit inquiry");
      }
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage("An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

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
              onClick={() => {
                setFormType("creator");
                setSubmitStatus("idle");
              }}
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
              onClick={() => {
                setFormType("brand");
                setSubmitStatus("idle");
              }}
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
            {submitStatus === "success" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
                  <CheckCircle size={32} className="text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  {formType === "creator" ? "Application Submitted!" : "Inquiry Sent!"}
                </h3>
                <p className="mt-2 text-muted">
                  {formType === "creator"
                    ? "Thanks for applying! We'll review your application and get back to you within 3-5 business days."
                    : "Thanks for reaching out! We'll review your inquiry and get back to you within 2-3 business days."}
                </p>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setSubmitStatus("idle")}
                  className="mt-6"
                >
                  Submit Another
                </Button>
              </div>
            ) : submitStatus === "error" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20">
                  <AlertCircle size={32} className="text-red-400" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Something went wrong
                </h3>
                <p className="mt-2 text-muted">{errorMessage}</p>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setSubmitStatus("idle")}
                  className="mt-6"
                >
                  Try Again
                </Button>
              </div>
            ) : formType === "creator" ? (
              <form onSubmit={handleCreatorSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Channel Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your channel name"
                      value={creatorForm.channelName}
                      onChange={(e) => setCreatorForm({ ...creatorForm, channelName: e.target.value })}
                      required
                      className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Platform
                    </label>
                    <select
                      value={creatorForm.platform}
                      onChange={(e) => setCreatorForm({ ...creatorForm, platform: e.target.value })}
                      required
                      className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-foreground focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover"
                    >
                      <option value="" className="bg-surface">Select platform</option>
                      <option value="youtube" className="bg-surface">YouTube</option>
                      <option value="instagram" className="bg-surface">Instagram</option>
                      <option value="both" className="bg-surface">Both</option>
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
                      value={creatorForm.niche}
                      onChange={(e) => setCreatorForm({ ...creatorForm, niche: e.target.value })}
                      required
                      className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Subscriber/Follower Count
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 50K subscribers"
                      value={creatorForm.followerCount}
                      onChange={(e) => setCreatorForm({ ...creatorForm, followerCount: e.target.value })}
                      required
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
                    value={creatorForm.email}
                    onChange={(e) => setCreatorForm({ ...creatorForm, email: e.target.value })}
                    required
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
                    value={creatorForm.contentDescription}
                    onChange={(e) => setCreatorForm({ ...creatorForm, contentDescription: e.target.value })}
                    required
                    className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover resize-none"
                  />
                </div>
                <Button variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      <Send size={18} className="mr-2" />
                      Submit Application
                    </>
                  )}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleBrandSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your company"
                      value={brandForm.companyName}
                      onChange={(e) => setBrandForm({ ...brandForm, companyName: e.target.value })}
                      required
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
                      value={brandForm.industry}
                      onChange={(e) => setBrandForm({ ...brandForm, industry: e.target.value })}
                      required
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
                    value={brandForm.email}
                    onChange={(e) => setBrandForm({ ...brandForm, email: e.target.value })}
                    required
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
                    value={brandForm.campaignGoals}
                    onChange={(e) => setBrandForm({ ...brandForm, campaignGoals: e.target.value })}
                    required
                    className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover resize-none"
                  />
                </div>
                <Button variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      <Send size={18} className="mr-2" />
                      Start Partnership
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
