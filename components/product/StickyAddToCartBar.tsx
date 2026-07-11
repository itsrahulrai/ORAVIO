"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";

export function StickyAddToCartBar({ product }: { product: Product }) {
  const addToCart = useCartStore((s) => s.addToCart);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product.id, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center gap-3 border-t border-[var(--color-border)] bg-white/95 backdrop-blur px-4 py-3 shadow-[0_-8px_24px_-12px_rgba(24,18,43,0.15)]">
      <div className="min-w-0">
        <p className="text-[11px] text-[var(--color-subtext)] truncate">{product.title}</p>
        <p className="text-base font-extrabold text-[var(--color-text)]">{formatPrice(product.price)}</p>
      </div>
      <button
        onClick={handleAdd}
        className="ml-auto flex flex-1 max-w-[200px] items-center justify-center gap-2 rounded-full bg-brand-gradient py-3 text-sm font-bold text-white active:scale-95 transition-transform"
      >
        {added ? (
          <>
            <Check className="h-4 w-4" /> Added
          </>
        ) : (
          <>
            <ShoppingCart className="h-4 w-4" /> Add to Cart
          </>
        )}
      </button>
    </div>
  );
}
