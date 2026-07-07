"use client";

import { motion } from "motion/react";
import Typewriter from "@/components/Typewriter";

export default function Laptop() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -120 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="mx-auto w-full max-w-2xl"
    >
      {/* Screen */}
      <div className="rounded-t-2xl border border-b-0 border-border bg-surface-raised p-2 shadow-neon-red-lg">
        <div dir="ltr" className="flex items-center gap-1.5 px-2 pb-2">
          <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary/20" />
        </div>
        <div
          dir="ltr"
          className="flex h-56 items-center rounded-lg bg-background px-6 font-mono text-sm text-emerald-400 sm:text-base"
        >
          <span>
            <span className="text-muted">$ </span>
            <Typewriter text='console.log("Learn to code with OpenCode");' />
          </span>
        </div>
      </div>

      {/* Base */}
      <div className="h-3 rounded-b-2xl border border-t-0 border-border bg-surface" />
      <div className="mx-auto h-2 w-1/3 rounded-b-xl bg-surface-raised" />
    </motion.div>
  );
}
