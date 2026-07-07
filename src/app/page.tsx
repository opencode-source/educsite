"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Laptop from "@/components/Laptop";

const features = [
  {
    title: "یادگیری از طریق ساختن",
    description:
      "هر دوره با پروژه‌های عملی همراه است، نه فقط تئوری. از همان درس اول کد واقعی بنویسید.",
  },
  {
    title: "مسیرهای رایگان و ویژه",
    description:
      "با دوره‌های رایگان ما شروع کنید، سپس با مسیرهای تخصصی ویژه که توسط مربیان صنعت تدریس می‌شوند، ارتقا پیدا کنید.",
  },
  {
    title: "سرفصل‌های به‌روز",
    description:
      "JavaScript، React، Python، MERN، هوش مصنوعی و امنیت سایبری — مهارت‌هایی که کارفرمایان به دنبال آن‌ها هستند.",
  },
];

const topics = ["JavaScript", "React", "Python", "MERN Stack", "AI/ML", "امنیت سایبری"];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="grid-backdrop relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            <span className="rounded-full border border-primary/40 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary-light">
              دوره‌های رایگان و ویژه
            </span>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
              با <span className="text-primary">OpenCode</span> برنامه‌نویسی یاد بگیر
            </h1>
            <p className="max-w-xl text-lg text-muted">
              دوره‌های عملی و پروژه‌محور برنامه‌نویسی در JavaScript، React،
              Python، MERN، هوش مصنوعی و امنیت سایبری &mdash; ساخته‌شده برای
              دانشجویانی که می‌خواهند کار واقعی تحویل دهند.
            </p>
          </motion.div>

          <Laptop />

          <Link href="/courses">
            <motion.span
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 0 28px rgba(220, 38, 38, 0.65), 0 0 64px rgba(220, 38, 38, 0.35)",
              }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-foreground shadow-neon-red"
            >
              شروع رایگان یادگیری
              <span aria-hidden>&larr;</span>
            </motion.span>
          </Link>
        </div>
      </section>

      {/* Features */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:grid-cols-3 sm:px-6"
      >
        {features.map((feature) => (
          <motion.div
            key={feature.title}
            variants={fadeUp}
            className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/50"
          >
            <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
            <p className="mt-2 text-sm text-muted">{feature.description}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* Topics */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6"
      >
        <motion.h2 variants={fadeUp} className="text-center text-2xl font-bold text-foreground sm:text-3xl">
          چیزهایی که یاد خواهید گرفت
        </motion.h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {topics.map((topic) => (
            <motion.span
              key={topic}
              variants={fadeUp}
              whileHover={{ scale: 1.06, borderColor: "#DC2626" }}
              className="rounded-full border border-border bg-surface px-5 py-2 font-mono text-sm text-foreground"
            >
              {topic}
            </motion.span>
          ))}
        </div>
      </motion.section>

      {/* CTA banner */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeUp}
        className="mx-auto mb-20 max-w-4xl rounded-3xl border border-primary/30 bg-surface px-6 py-12 text-center shadow-neon-red sm:px-12"
      >
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
          آماده‌اید اولین خط کد خود را بنویسید؟
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          همین امروز به OpenCode بپیوندید و با سه دوره‌ی رایگان شروع کنید
          &mdash; بدون نیاز به کارت اعتباری.
        </p>
        <Link href="/courses">
          <motion.span
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-base font-semibold text-foreground shadow-neon-red hover:shadow-neon-red-lg"
          >
            مشاهده دوره‌ها
          </motion.span>
        </Link>
      </motion.section>
    </div>
  );
}
