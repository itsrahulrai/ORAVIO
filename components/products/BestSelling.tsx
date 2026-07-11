"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { bestSelling } from "@/constants/data";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const tabs = ["Featured", "Best Selling", "New Arrivals", "Best Rated"];

export function BestSelling() {
  const [active, setActive] = useState(tabs[0]);

  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pb-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-2">
        <SectionHeading title="Best Selling Products" href="/shop" />
      </div>
      <div className="flex gap-1 mb-6 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={cn(
              "relative whitespace-nowrap px-4 py-2 text-sm font-semibold rounded-full transition-colors",
              active === tab
                ? "text-white"
                : "text-[var(--color-subtext)] hover:text-[var(--color-text)]"
            )}
          >
            {active === tab && (
              <motion.span
                layoutId="best-selling-tab"
                className="absolute inset-0 rounded-full bg-brand-gradient"
                transition={{ type: "spring", duration: 0.5 }}
              />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {bestSelling.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
