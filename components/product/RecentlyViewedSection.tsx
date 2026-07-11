"use client";

import { useCartStore } from "@/store/useCartStore";
import { products } from "@/constants/data";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function RecentlyViewedSection({ excludeId }: { excludeId?: string }) {
  const recentlyViewed = useCartStore((s) => s.recentlyViewed);
  const items = recentlyViewed
    .filter((id) => id !== excludeId)
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 5);

  if (items.length === 0) return null;

  return (
    <section className="mt-8">
      <SectionHeading title="Recently Viewed" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
