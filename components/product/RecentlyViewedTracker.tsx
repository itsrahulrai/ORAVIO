"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/useCartStore";

export function RecentlyViewedTracker({ productId }: { productId: string }) {
  const addRecentlyViewed = useCartStore((s) => s.addRecentlyViewed);

  useEffect(() => {
    addRecentlyViewed(productId);
  }, [productId, addRecentlyViewed]);

  return null;
}
