"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { topCategories } from "@/constants/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TopCategories() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pb-8">
      <SectionHeading title="Top Categories" href="/shop" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {topCategories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <Link href={`/shop?category=${cat.id}`} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 45vw, 200px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 w-full p-3 text-white">
                <p className="text-sm font-bold">{cat.name}</p>
                <span className="text-[11px] font-semibold text-white/80">Explore Now →</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
