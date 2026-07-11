"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { banners } from "@/constants/data";

export function PromoBanners() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {banners.map((banner, i) => (
          <motion.div
            key={banner.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="relative overflow-hidden rounded-2xl"
          >
            <Image
              src={banner.image}
              alt=""
              width={600}
              height={300}
              className="w-full h-auto object-cover"
              priority={i === 0}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}