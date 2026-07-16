"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronRight } from "lucide-react";
import Link from "next/link";
import { navLinks, categories } from "@/constants/data";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-0 top-0 z-50 h-full w-[86%] max-w-sm bg-white shadow-2xl lg:hidden overflow-y-auto"
          >
            <div className="relative overflow-hidden bg-brand-gradient px-5 pt-6 pb-8">
              <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <div className="relative flex items-center justify-between">
                <span className="text-2xl font-extrabold text-white tracking-tight">
                  ORAVIO
                </span>
                <button
                  onClick={onClose}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white active:scale-95 transition-transform"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="relative mt-1 text-xs text-white/75">
                Premium picks, curated for you
              </p>
            </div>

            <nav className="flex flex-col gap-1 px-4 pt-4 mb-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-bg)] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    {link.label}
                    {link.badge && (
                      <span className="rounded-full bg-brand-gradient px-2 py-0.5 text-[10px] font-bold text-white shadow-[0_2px_8px_-2px_rgba(168,85,247,0.6)]">
                        {link.badge}
                      </span>
                    )}
                  </span>
                  <ChevronRight className="h-4 w-4 text-[var(--color-subtext)]" />
                </Link>
              ))}
            </nav>

            <div className="mx-4 h-px bg-[var(--color-border)]" />

            <p className="px-4 pt-4 mb-2 text-xs font-bold uppercase tracking-wider text-[var(--color-subtext)]">
              Categories
            </p>
            <div className="flex flex-col gap-0.5 px-2 pb-6">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.id}`}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[var(--color-text)] hover:bg-[var(--color-bg)] transition-colors"
                >
                  {cat.name}
                  <span className="text-xs text-[var(--color-subtext)]">
                    {cat.items}+
                  </span>
                </Link>
              ))}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}