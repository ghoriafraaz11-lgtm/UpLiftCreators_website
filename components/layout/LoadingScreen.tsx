"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { SITE } from "@/lib/constants";

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          aria-label="Loading"
          role="status"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative h-16 w-16 overflow-hidden rounded-2xl bg-white shadow-2xl shadow-primary/50"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/50 to-primary/0 rounded-2xl blur-lg" />
            <div className="absolute inset-0 bg-black/30 rounded-2xl" />
            <Image
              src="/logo.ico"
              alt="UpLift Creators Logo"
              fill
              className="object-cover relative z-10 contrast-125 brightness-110"
            />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-6 text-sm font-medium tracking-widest text-muted"
          >
            {SITE.name}
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeInOut" }}
            className="mt-8 h-px w-32 origin-left bg-gradient-to-r from-transparent via-white/50 to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
