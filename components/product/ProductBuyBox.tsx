"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, ShoppingCart, Minus, Plus, Check } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/Button";

export function ProductBuyBox({ product }: { product: Product }) {
  const router = useRouter();
  const addToCart = useCartStore((s) => s.addToCart);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const wishlisted = useCartStore((s) => s.wishlist.includes(product.id));

  const [color, setColor] = useState(product.colors?.[0]);
  const [size, setSize] = useState(product.sizes?.[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product.id, qty, color, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product.id, qty, color, size);
    router.push("/cart");
  };

  return (
    <div>
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-extrabold text-[var(--color-text)]">
          {formatPrice(product.price)}
        </span>
        {product.oldPrice && (
          <span className="text-base text-[var(--color-subtext)] line-through">
            {formatPrice(product.oldPrice)}
          </span>
        )}
        {product.discount ? (
          <span className="rounded-full bg-[var(--color-danger)]/10 px-2.5 py-1 text-xs font-bold text-[var(--color-danger)]">
            Save {product.discount}%
          </span>
        ) : null}
      </div>

      <p className="mt-1 text-xs text-[var(--color-subtext)]">
        Sold by <span className="font-semibold text-[var(--color-text)]">{product.vendor}</span>
      </p>

      <p className="mt-4 text-sm leading-relaxed text-[var(--color-subtext)]">
        {product.description}
      </p>

      {product.colors && (
        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-subtext)] mb-2">
            Color
          </p>
          <div className="flex gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                aria-label={`Select color ${c}`}
                className={`h-8 w-8 rounded-full border-2 transition-transform ${
                  color === c ? "border-[var(--color-primary)] scale-110" : "border-white"
                } shadow-sm ring-1 ring-[var(--color-border)]`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      )}

      {product.sizes && (
        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-subtext)] mb-2">
            Size
          </p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  size === s
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                    : "border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]/50"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 flex items-center gap-3">
        <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-subtext)]">
          Quantity
        </p>
        <div className="flex items-center rounded-full border border-[var(--color-border)]">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-8 w-8 items-center justify-center text-[var(--color-text)]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-8 text-center text-sm font-semibold">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
            className="flex h-8 w-8 items-center justify-center text-[var(--color-text)]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
        <span className="text-xs text-[var(--color-subtext)]">{product.stock} in stock</span>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={handleAdd} size="lg" className="flex-1 min-w-[180px]">
          {added ? (
            <>
              <Check className="h-4 w-4" /> Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </>
          )}
        </Button>
        <Button onClick={handleBuyNow} variant="secondary" size="lg" className="flex-1 min-w-[140px]">
          Buy Now
        </Button>
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
            wishlisted
              ? "border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
              : "border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent)]"
          }`}
        >
          <Heart className="h-5 w-5" fill={wishlisted ? "currentColor" : "none"} />
        </button>
      </div>
    </div>
  );
}
