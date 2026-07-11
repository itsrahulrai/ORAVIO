"use client";

import { motion } from "framer-motion";
import { Headphones, Watch, Smartphone, Camera, Footprints } from "lucide-react";
import { Button } from "@/components/ui/Button";

const floatingIcons = [Headphones, Watch, Smartphone, Camera, Footprints];

export function PromoStrip() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pb-8">
      <div className="relative overflow-hidden rounded-2xl bg-brand-gradient px-6 sm:px-10 py-8 flex flex-wrap items-center justify-between gap-6">
        <div className="relative z-10 text-white">
          <span className="text-xs font-bold uppercase tracking-wide text-white/70">
            Big Savings on
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">Top Brands</h3>
          <Button variant="secondary" className="mt-4">
            Shop Now
          </Button>
        </div>

        <div className="relative z-10 flex gap-4 sm:gap-6">
          {floatingIcons.map((Icon, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3 + i * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
              className="hidden sm:flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm"
            >
              <Icon className="h-7 w-7" />
            </motion.span>
          ))}
        </div>

        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl"
        />
      </div>
    </section>
  );
}
