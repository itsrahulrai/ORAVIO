"use client";

import { AnimatePresence, motion } from "framer-motion";
import { categories } from "@/constants/data";
import * as Icons from "lucide-react";
import Link from "next/link";

export function MegaMenu({ open }: { open: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="absolute left-0 right-0 top-full z-40 mx-auto mt-2 w-full max-w-[1440px] px-4 lg:px-8"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[0_24px_48px_-16px_rgba(23,23,23,0.18)]">
            {categories.map((cat) => {
              const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[cat.icon] ?? Icons.Tag;
              return (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.id}`}
                  className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-[var(--color-bg)]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gradient text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-[var(--color-text)]">
                      {cat.name}
                    </span>
                    <span className="block text-xs text-[var(--color-subtext)]">
                      {cat.items}+ items
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}