"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import coursesData from "@/data/courses.json";
import type { Course } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

const courses = coursesData as Course[];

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

export default function CourseDetailPage() {
  const params = useParams<{ id: string }>();
  const course = courses.find((item) => item.id === params.id);

  const { isAuthenticated } = useAuth();
  const { addItem, isInCart } = useCart();
  const { showToast } = useToast();

  if (!course) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-foreground">دوره پیدا نشد</h1>
        <p className="mt-2 text-muted">
          دوره‌ای که به دنبال آن بودید پیدا نکردیم.
        </p>
        <Link
          href="/courses"
          className="mt-6 inline-block rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-foreground shadow-neon-red"
        >
          بازگشت به دوره‌ها
        </Link>
      </div>
    );
  }

  const inCart = isInCart(course.id);

  function handleAddToCart() {
    if (!course) return;
    if (!isAuthenticated) {
      showToast("لطفاً ابتدا وارد شوید", "error");
      return;
    }
    if (!inCart) {
      addItem({ id: course.id, title: course.title, price: course.price });
      showToast(`${course.title} به سبد خرید اضافه شد`);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mx-auto max-w-4xl px-4 py-12 sm:px-6"
    >
      <Link href="/courses" className="text-sm text-muted hover:text-primary">
        &rarr; بازگشت به دوره‌ها
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span
          className={`rounded-full border px-3 py-1 text-xs font-medium ${difficultyStyles[course.difficulty]}`}
        >
          {difficultyLabels[course.difficulty]}
        </span>
        <span className="text-sm text-muted">
          {course.instructor} &middot; {course.duration} ساعت
        </span>
      </div>

      <h1 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
        {course.title}
      </h1>

      <div className="mt-8">
        {course.type === "free" ? (
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <video
              controls
              className="aspect-video w-full bg-black"
              src={course.videoUrl}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-primary/30 bg-surface px-6 py-14 text-center shadow-neon-red">
            <p className="text-lg font-semibold text-foreground">
              برای دسترسی به این محتوا خریداری کنید
            </p>
            <p className="max-w-sm text-sm text-muted">
              این یک دوره‌ی ویژه است. آن را به سبد خرید خود اضافه کنید تا به
              ویدئوهای کامل دوره دسترسی پیدا کنید.
            </p>
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary-light">
                ${course.price}
              </span>
              <motion.button
                type="button"
                onClick={handleAddToCart}
                whileHover={!isAuthenticated || inCart ? undefined : { scale: 1.05 }}
                whileTap={!isAuthenticated || inCart ? undefined : { scale: 0.95 }}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-shadow ${
                  !isAuthenticated || inCart
                    ? "cursor-not-allowed bg-surface-raised text-muted"
                    : "bg-primary text-foreground shadow-neon-red hover:shadow-neon-red-lg"
                }`}
              >
                {inCart ? "در سبد خرید" : "افزودن به سبد خرید"}
              </motion.button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold text-foreground">درباره این دوره</h2>
        <p className="mt-3 leading-relaxed text-muted">{course.description}</p>
      </div>
    </motion.div>
  );
}
