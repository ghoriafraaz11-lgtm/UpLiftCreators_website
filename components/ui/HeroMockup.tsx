"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Film,
  Image as ImageIcon,
  Instagram,
  Play,
  TrendingUp,
  Youtube,
} from "lucide-react";

export function HeroMockup() {
  return (
    <div className="relative mx-auto h-[380px] w-full max-w-lg sm:h-[460px] lg:h-[520px]">
      {/* Main dashboard card */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-x-4 top-8 rounded-2xl border border-border bg-surface/80 p-5 shadow-card backdrop-blur-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/20">
              <Youtube size={16} className="text-red-400" />
            </div>
            <div>
              <p className="text-xs font-medium text-foreground">YouTube Studio</p>
              <p className="text-[10px] text-muted">Last 28 days</p>
            </div>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-green-500/10 px-2 py-0.5">
            <TrendingUp size={10} className="text-green-400" />
            <span className="text-[10px] font-medium text-green-400">+127%</span>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-2">
          {[
            { label: "Views", value: "2.4M" },
            { label: "Watch Time", value: "890K" },
            { label: "Subscribers", value: "+12K" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-white/[0.03] p-2.5"
            >
              <p className="text-[10px] text-muted">{stat.label}</p>
              <p className="text-sm font-bold text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="flex h-16 items-end gap-1">
          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.8 + i * 0.05, duration: 0.5 }}
              className="flex-1 rounded-sm bg-gradient-to-t from-white/20 to-white/5"
            />
          ))}
        </div>
      </motion.div>

      {/* Instagram Reels card */}
      <motion.div
        animate={{ y: [0, 6, 0], x: [0, 4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute -right-2 top-0 w-36 rounded-2xl border border-border bg-surface/90 p-3 shadow-card backdrop-blur-xl"
      >
        <div className="mb-2 flex items-center gap-1.5">
          <Instagram size={12} className="text-pink-400" />
          <span className="text-[10px] font-medium text-foreground">Reels</span>
        </div>
        <div className="relative aspect-[9/14] overflow-hidden rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-600/20">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Play size={14} className="ml-0.5 text-white" fill="white" />
            </div>
          </div>
          <div className="absolute bottom-2 left-2 right-2">
            <div className="flex items-center gap-1">
              <BarChart3 size={8} className="text-white/70" />
              <span className="text-[8px] text-white/70">1.2M views</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Thumbnail card */}
      <motion.div
        animate={{ y: [0, -5, 0], x: [0, -3, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -left-4 bottom-32 w-40 rounded-2xl border border-border bg-surface/90 p-3 shadow-card backdrop-blur-xl"
      >
        <div className="mb-2 flex items-center gap-1.5">
          <ImageIcon size={12} className="text-amber-400" />
          <span className="text-[10px] font-medium text-foreground">Thumbnail</span>
        </div>
        <div className="aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-amber-500/30 to-red-600/30">
          <div className="flex h-full flex-col items-center justify-center p-2">
            <p className="text-center text-[9px] font-black uppercase leading-tight text-white">
              This Changed Everything
            </p>
            <span className="mt-1 rounded bg-red-500 px-1.5 py-0.5 text-[7px] font-bold text-white">
              CTR 12.4%
            </span>
          </div>
        </div>
      </motion.div>

      {/* Editing timeline card */}
      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="absolute -bottom-2 left-8 right-8 rounded-2xl border border-border bg-surface/90 p-3 shadow-card backdrop-blur-xl"
      >
        <div className="mb-2 flex items-center gap-1.5">
          <Film size={12} className="text-blue-400" />
          <span className="text-[10px] font-medium text-foreground">Editing Timeline</span>
        </div>
        <div className="space-y-1.5">
          {[
            { color: "bg-blue-400/60", width: "w-full" },
            { color: "bg-purple-400/60", width: "w-3/4" },
            { color: "bg-green-400/60", width: "w-1/2" },
          ].map((track, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`h-3 ${track.width} rounded ${track.color}`} />
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[9px] text-muted">00:14:32</span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[8px] text-foreground">
            Rendering...
          </span>
        </div>
      </motion.div>
    </div>
  );
}
