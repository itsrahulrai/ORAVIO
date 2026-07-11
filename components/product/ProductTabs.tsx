"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { Rating } from "@/components/ui/Rating";
import { cn } from "@/lib/utils";

export function ProductTabs({ product }: { product: Product }) {
  const tabs = ["Description", "Specifications", `Reviews (${product.reviews})`];
  const [active, setActive] = useState(tabs[0]);

  return (
    <div className="mt-10">
      <div className="flex gap-1 border-b border-[var(--color-border)] overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className="relative whitespace-nowrap px-4 py-3 text-sm font-semibold text-[var(--color-subtext)] data-[active=true]:text-[var(--color-primary)]"
            data-active={active === tab}
          >
            {tab}
            {active === tab && (
              <motion.span
                layoutId="product-tab-underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gradient"
              />
            )}
          </button>
        ))}
      </div>

      <div className="py-6">
        {active === "Description" && (
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--color-subtext)]">
            {product.description}
          </p>
        )}

        {active === "Specifications" && (
          <div className="max-w-xl divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)]">
            {(product.specs ?? []).map((spec) => (
              <div key={spec.label} className="flex justify-between px-4 py-3 text-sm">
                <span className="text-[var(--color-subtext)]">{spec.label}</span>
                <span className="font-semibold text-[var(--color-text)]">{spec.value}</span>
              </div>
            ))}
            {!product.specs?.length && (
              <p className="px-4 py-3 text-sm text-[var(--color-subtext)]">
                No specifications listed for this product.
              </p>
            )}
          </div>
        )}

        {active === `Reviews (${product.reviews})` && (
          <div className="max-w-2xl space-y-5">
            <div className="flex items-center gap-4 rounded-2xl border border-[var(--color-border)] p-4">
              <span className="text-3xl font-extrabold text-[var(--color-text)]">
                {product.rating}
              </span>
              <div>
                <Rating value={product.rating} />
                <p className="text-xs text-[var(--color-subtext)] mt-1">
                  Based on {product.reviews} reviews
                </p>
              </div>
            </div>
            {(product.reviewsList ?? []).map((review) => (
              <div key={review.id} className={cn("border-b border-[var(--color-border)] pb-5")}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[var(--color-text)]">{review.author}</span>
                  <span className="text-xs text-[var(--color-subtext)]">{review.date}</span>
                </div>
                <Rating value={review.rating} />
                <p className="mt-2 text-sm text-[var(--color-subtext)]">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
