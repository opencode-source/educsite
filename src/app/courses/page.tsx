"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import coursesData from "@/data/courses.json";
import type { Course } from "@/lib/types";
import CourseCard from "@/components/CourseCard";

const courses = coursesData as Course[];

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

export default function CoursesPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return courses;
    return courses.filter((course) =>
      course.title.toLowerCase().includes(normalized)
    );
  }, [query]);

  const freeCourses = filtered.filter((course) => course.type === "free");
  const premiumCourses = filtered.filter((course) => course.type === "premium");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10 flex flex-col gap-4">
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">دوره‌ها</h1>
        <p className="max-w-2xl text-muted">
          مجموعه‌ی کامل دوره‌های رایگان و ویژه‌ی برنامه‌نویسی را مرور کنید.
        </p>

        <div className="relative max-w-md">
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="جستجوی دوره بر اساس عنوان..."
            className="w-full rounded-full border border-border bg-surface px-5 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      <section className="mb-14">
        <h2 className="mb-6 text-xl font-semibold text-foreground">دوره‌های رایگان</h2>
        {freeCourses.length > 0 ? (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {freeCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </motion.div>
        ) : (
          <p className="text-sm text-muted">هیچ دوره‌ی رایگانی با جستجوی شما مطابقت ندارد.</p>
        )}
      </section>

      <section>
        <h2 className="mb-6 text-xl font-semibold text-foreground">دوره‌های ویژه</h2>
        {premiumCourses.length > 0 ? (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {premiumCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </motion.div>
        ) : (
          <p className="text-sm text-muted">هیچ دوره‌ی ویژه‌ای با جستجوی شما مطابقت ندارد.</p>
        )}
      </section>
    </div>
  );
}
