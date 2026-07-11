"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import Link from "next/link";
import { categories } from "@/constants/data";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

function CategoryCard({ cat }: { cat: (typeof categories)[number] }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[cat.icon] ?? Icons.Tag;
  return (
    <Link href={`/shop?category=${cat.id}`} className="block h-full">
      <motion.div
        whileHover={{ y: -6, scale: 1.03 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="flex h-full flex-col items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-6 text-center shadow-sm hover:shadow-[0_16px_32px_-14px_rgba(108,44,247,0.3)] hover:border-transparent"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-bg)] text-[var(--color-primary)] group-hover:bg-brand-gradient">
          <Icon className="h-6 w-6" />
        </span>
        <span>
          <span className="block text-sm font-bold text-[var(--color-text)]">{cat.name}</span>
          <span className="block text-xs text-[var(--color-subtext)]">{cat.items}+ Items</span>
        </span>
      </motion.div>
    </Link>
  );
}

export function CategorySection() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 py-8">
      {/* Mobile slider */}
      <div className="sm:hidden -mx-4 px-4">
        <Swiper slidesPerView={2.4} spaceBetween={12} className="cat-swiper">
          {categories.map((cat) => (
            <SwiperSlide key={cat.id}>
              <CategoryCard cat={cat} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop grid */}
      <div className="hidden sm:grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
        {categories.map((cat) => (
          <CategoryCard key={cat.id} cat={cat} />
        ))}
      </div>
    </section>
  );
}
