"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const success = login(identifier, password);
    if (success) {
      router.push("/");
    } else {
      setError("ایمیل یا شماره تلفن و رمز عبور خود را وارد کنید.");
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="rounded-2xl border border-border bg-surface p-8 shadow-neon-red"
      >
        <h1 className="text-2xl font-bold text-foreground">خوش آمدید</h1>
        <p className="mt-1 text-sm text-muted">
          برای ادامه با ایمیل یا شماره تلفن خود وارد شوید.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="identifier" className="text-sm font-medium text-foreground">
              ایمیل یا شماره تلفن
            </label>
            <input
              id="identifier"
              type="text"
              dir="ltr"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              placeholder="you@example.com یا 09121234567"
              className="rounded-lg border border-border bg-surface-raised px-4 py-2.5 text-end text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-medium text-foreground">
              رمز عبور
            </label>
            <input
              id="password"
              type="password"
              dir="ltr"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
              className="rounded-lg border border-border bg-surface-raised px-4 py-2.5 text-end text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {error && <p className="text-sm text-primary-light">{error}</p>}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-2 w-full rounded-full bg-primary py-2.5 text-sm font-semibold text-foreground shadow-neon-red hover:shadow-neon-red-lg"
          >
            ورود
          </motion.button>
        </form>

        <p className="mt-6 text-center text-xs text-muted">
          فقط نسخه‌ی نمایشی &mdash; با هر ایمیل/تلفن و رمز عبوری وارد می‌شوید.
        </p>
      </motion.div>
    </div>
  );
}
