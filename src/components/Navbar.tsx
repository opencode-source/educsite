"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "/", label: "خانه" },
  { href: "/courses", label: "دوره‌ها" },
  { href: "/cart", label: "سبد خرید" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, user, logout } = useAuth();
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          dir="ltr"
          className="font-mono text-lg font-bold tracking-tight text-foreground"
        >
          Open<span className="text-primary">Code</span>
        </Link>

        <ul className="hidden items-center gap-8 sm:flex">
          {links.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive ? "text-primary" : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  {link.label}
                  {link.href === "/cart" && totalItems > 0 && (
                    <span className="ms-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-foreground shadow-neon-red">
                      {totalItems}
                    </span>
                  )}
                </Link>
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-[21px] start-0 end-0 h-[2px] bg-primary"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="hidden text-sm text-muted sm:inline">
                سلام، {user?.name}
              </span>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  logout();
                  router.push("/");
                }}
                className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                خروج
              </motion.button>
            </>
          ) : (
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/login"
                className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-foreground shadow-neon-red transition-shadow hover:shadow-neon-red-lg"
              >
                ورود
              </Link>
            </motion.div>
          )}
        </div>
      </nav>

      <ul className="flex items-center justify-around border-t border-border/60 py-2 sm:hidden">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`text-xs font-medium ${
                pathname === link.href ? "text-primary" : "text-foreground/70"
              }`}
            >
              {link.label}
              {link.href === "/cart" && totalItems > 0 && (
                <span className="ms-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-foreground">
                  {totalItems}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
}
