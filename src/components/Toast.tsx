"use client";

import { AnimatePresence, motion } from "motion/react";
import { useToast } from "@/context/ToastContext";

export default function ToastStack() {
  const { toasts, dismissToast } = useToast();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:items-end sm:px-6">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={() => dismissToast(toast.id)}
            className="pointer-events-auto flex max-w-sm cursor-pointer items-center gap-3 rounded-xl border border-primary/40 bg-surface-raised/95 px-4 py-3 text-sm text-foreground shadow-neon-red backdrop-blur"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-primary shadow-neon-red" />
            {toast.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
