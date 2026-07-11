"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Eye, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";

export function ProductCard({ product }: { product: Product }) {
  const addToCart = useCartStore((s) => s.addToCart);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const wishlisted = useCartStore((s) => s.wishlist.includes(product.id));

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-3 shadow-[0_2px_10px_-4px_rgba(24,18,43,0.08)] hover:shadow-[0_18px_36px_-16px_rgba(76,29,149,0.32)] transition-shadow duration-300"
    >
      <Link href={`/product/${product.slug}`} className="relative aspect-square w-full overflow-hidden rounded-xl bg-[var(--color-bg)] block">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 45vw, 220px"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.discount ? <Badge tone="danger">-{product.discount}%</Badge> : null}
          {product.badge === "new" && <Badge tone="success">New</Badge>}
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label="Add to wishlist"
          className={`absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-colors ${
            wishlisted
              ? "bg-[var(--color-accent)] text-white"
              : "bg-white/90 text-[var(--color-text)] hover:bg-[var(--color-accent)] hover:text-white"
          }`}
        >
          <Heart className="h-4 w-4" fill={wishlisted ? "currentColor" : "none"} />
        </button>

        <span
          aria-label="Quick view"
          className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[var(--color-text)] shadow-sm opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-[var(--color-primary)] hover:text-white"
        >
          <Eye className="h-4 w-4" />
        </span>
      </Link>

      <div className="mt-3 flex flex-1 flex-col gap-1.5 px-1">
        <span className="text-[11px] font-medium uppercase tracking-wide text-[var(--color-primary)]">
          {product.category}
        </span>
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-semibold leading-snug text-[var(--color-text)] line-clamp-1 hover:text-[var(--color-primary)]">
            {product.title}
          </h3>
        </Link>
        <Rating value={product.rating} count={product.reviews} />
        <div className="mt-0.5 flex items-baseline gap-2">
          <span className="text-base font-bold text-[var(--color-text)]">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-[var(--color-subtext)] line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={() => addToCart(product.id)}
        className="mt-3 flex items-center justify-center gap-2 rounded-full bg-brand-gradient py-2.5 text-xs font-bold text-white shadow-sm transition-transform active:scale-95 hover:shadow-md"
      >
        <ShoppingCart className="h-3.5 w-3.5" />
        Add to Cart
      </button>
    </motion.div>
  );
}
