"use client";

import { AnimatePresence, motion } from "motion/react";
import type { CartItem } from "@/lib/types";

export default function PaymentModal({
  items,
  total,
  onClose,
}: {
  items: CartItem[];
  total: number;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={(event) => event.stopPropagation()}
          className="w-full max-w-md rounded-2xl border border-primary/30 bg-surface p-6 shadow-neon-red-lg"
        >
          <h2 className="text-xl font-bold text-foreground">خلاصه پرداخت</h2>
          <p className="mt-1 text-sm text-muted">سفارش خود را در زیر بررسی کنید.</p>

          <ul className="mt-5 flex max-h-48 flex-col gap-3 overflow-y-auto">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-border bg-surface-raised px-4 py-3"
              >
                <span className="text-sm text-foreground">{item.title}</span>
                <span className="font-mono text-sm text-primary-light">
                  ${item.price}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
            <span className="text-base font-semibold text-foreground">جمع کل</span>
            <span className="font-mono text-lg font-bold text-primary-light">
              ${total}
            </span>
          </div>

          <div className="mt-5 rounded-lg border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-primary-light">
            درگاه پرداخت متصل نیست. این یک نسخه نمایشی است.
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="mt-6 w-full rounded-full bg-primary py-2.5 text-sm font-semibold text-foreground shadow-neon-red transition-shadow hover:shadow-neon-red-lg"
          >
            بستن
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
