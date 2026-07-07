"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "@/context/CartContext";
import PaymentModal from "@/components/PaymentModal";

export default function CartPage() {
  const { items, totalPrice, removeItem } = useCart();
  const [showPayment, setShowPayment] = useState(false);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground sm:text-4xl">سبد خرید شما</h1>

      {items.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface px-6 py-16 text-center">
          <p className="text-muted">سبد خرید شما خالی است.</p>
          <Link
            href="/courses"
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-foreground shadow-neon-red hover:shadow-neon-red-lg"
          >
            مشاهده دوره‌ها
          </Link>
        </div>
      ) : (
        <>
          <motion.ul layout className="mt-8 flex flex-col gap-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.li
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center justify-between rounded-2xl border border-border bg-surface px-5 py-4"
                >
                  <div>
                    <p className="font-medium text-foreground">{item.title}</p>
                    <p className="mt-0.5 font-mono text-sm text-primary-light">
                      ${item.price}
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => removeItem(item.id)}
                    className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-muted transition-colors hover:border-primary hover:text-primary"
                  >
                    حذف
                  </motion.button>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>

          <div className="mt-8 flex items-center justify-between rounded-2xl border border-primary/30 bg-surface px-6 py-5 shadow-neon-red">
            <span className="text-lg font-semibold text-foreground">جمع کل</span>
            <span className="font-mono text-2xl font-bold text-primary-light">
              ${totalPrice}
            </span>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowPayment(true)}
            className="mt-6 w-full rounded-full bg-primary py-3.5 text-base font-semibold text-foreground shadow-neon-red hover:shadow-neon-red-lg"
          >
            پرداخت
          </motion.button>
        </>
      )}

      {showPayment && (
        <PaymentModal
          items={items}
          total={totalPrice}
          onClose={() => setShowPayment(false)}
        />
      )}
    </div>
  );
}
