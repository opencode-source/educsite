"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import type { Course } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const difficultyStyles: Record<Course["difficulty"], string> = {
  beginner: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  intermediate: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  advanced: "bg-primary/15 text-primary-light border-primary/40",
};

const difficultyLabels: Record<Course["difficulty"], string> = {
  beginner: "مقدماتی",
  intermediate: "متوسط",
  advanced: "پیشرفته",
};

export default function CourseCard({ course }: { course: Course }) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { addItem, isInCart } = useCart();
  const { showToast } = useToast();

  const inCart = isInCart(course.id);

  function handleAction() {
    if (!isAuthenticated) {
      showToast("لطفاً ابتدا وارد شوید", "error");
      return;
    }

    if (course.type === "free") {
      router.push(`/courses/${course.id}`);
      return;
    }

    if (!inCart) {
      addItem({ id: course.id, title: course.title, price: course.price });
      showToast(`${course.title} به سبد خرید اضافه شد`);
    }
  }

  const actionLabel =
    course.type === "free" ? "مشاهده ویدئو" : inCart ? "در سبد خرید" : "افزودن به سبد خرید";
  const actionDisabledLook = !isAuthenticated || (course.type === "premium" && inCart);

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-primary/50"
    >
      <Link href={`/courses/${course.id}`} className="block">
        <div className="grid-backdrop relative flex h-32 items-center justify-center border-b border-border bg-surface-raised">
          <span
            dir="ltr"
            className="font-mono text-3xl font-bold text-primary/70 transition-transform group-hover:scale-110"
          >
            {"</>"}
          </span>
          <span
            className={`absolute end-3 top-3 rounded-full border px-2.5 py-0.5 text-xs font-medium ${difficultyStyles[course.difficulty]}`}
          >
            {difficultyLabels[course.difficulty]}
          </span>
        </div>
        <div className="flex flex-col gap-2 p-5 pb-3">
          <h3 className="line-clamp-2 text-lg font-semibold text-foreground group-hover:text-primary-light">
            {course.title}
          </h3>
          <p className="text-sm text-muted">
            {course.instructor} &middot; {course.duration} ساعت
          </p>
        </div>
      </Link>

      <div className="mt-auto flex items-center justify-between gap-3 p-5 pt-3">
        <span
          className={
            course.type === "free"
              ? "rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-400"
              : "rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-semibold text-primary-light"
          }
        >
          {course.type === "free" ? "رایگان" : `$${course.price}`}
        </span>

        <motion.button
          type="button"
          onClick={handleAction}
          whileHover={actionDisabledLook ? undefined : { scale: 1.05 }}
          whileTap={actionDisabledLook ? undefined : { scale: 0.95 }}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-shadow ${
            actionDisabledLook
              ? "cursor-not-allowed bg-surface-raised text-muted"
              : "bg-primary text-foreground shadow-neon-red hover:shadow-neon-red-lg"
          }`}
        >
          {actionLabel}
        </motion.button>
      </div>
    </motion.div>
  );
}
