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
      whileHover={{ y: -8 }}
      className="group relative flex flex-col rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-3 shadow-[0_2px_10px_-4px_rgba(24,18,43,0.08)] transition-all duration-300 hover:shadow-[0_22px_45px_-14px_rgba(76,29,149,0.35),0_0_0_1px_rgba(201,162,39,0.35)] hover:border-[var(--color-gold)]/40"
    >
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden rounded-xl bg-[var(--color-bg)] block"
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 45vw, 220px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.12]"
        />

        {/* premium shine sweep */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -inset-y-10 -left-1/2 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:translate-x-[260%]" />
        </div>

        {/* subtle bottom gradient for depth + legibility */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.discount ? (
            <span className="relative">
              <Badge tone="danger">-{product.discount}%</Badge>
              <span className="absolute inset-0 rounded-full animate-ping bg-red-500/30" />
            </span>
          ) : null}
          {product.badge === "new" && (
            <Badge tone="success">
              <span className="bg-gradient-to-r from-[var(--color-gold)] to-amber-300 bg-clip-text text-transparent font-bold">
                New
              </span>
            </Badge>
          )}
        </div>

        {/* merged action pill: wishlist + quick view, royal glass treatment */}
        <div className="absolute top-2 right-2 flex items-center gap-1 -translate-y-3 opacity-0 rounded-full bg-white/90 backdrop-blur-md p-1 shadow-sm ring-1 ring-black/5 transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-hover:ring-[var(--color-gold)]/50 group-hover:shadow-[0_4px_16px_-4px_rgba(201,162,39,0.45)]">
          <div className="group/wish relative">
            <motion.button
              whileTap={{ scale: 0.8 }}
              whileHover={{ scale: 1.1 }}
              onClick={(e) => {
                e.preventDefault();
                toggleWishlist(product.id);
              }}
              aria-label="Add to wishlist"
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200 ${
                wishlisted
                  ? "bg-[var(--color-accent)] text-white ring-2 ring-[var(--color-gold)]/60"
                  : "text-[var(--color-text)] hover:bg-[var(--color-accent)] hover:text-white hover:ring-2 hover:ring-[var(--color-gold)]/40"
              }`}
            >
              <motion.span
                animate={wishlisted ? { scale: [1, 1.4, 1] } : { scale: 1 }}
                transition={{ duration: 0.35 }}
              >
                <Heart
                  className="h-4 w-4"
                  fill={wishlisted ? "currentColor" : "none"}
                />
              </motion.span>
            </motion.button>
            <span className="pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md bg-[var(--color-text)] px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-sm transition-opacity duration-200 group-hover/wish:opacity-100">
              {wishlisted ? "Saved" : "Wishlist"}
            </span>
          </div>

          {/* divider only visible once quick view slides in */}
          <span className="h-4 w-px scale-y-0 bg-[var(--color-border)] transition-transform duration-300 group-hover:scale-y-100" />

          <div className="group/quick relative">
            <button
              type="button"
              aria-label="Quick view"
              onClick={(e) => {
                e.preventDefault();
                // TODO: Open quick view modal
              }}
              className="flex h-7 w-0 items-center justify-center overflow-hidden rounded-full text-[var(--color-text)] opacity-0 transition-all duration-300 group-hover:w-7 group-hover:opacity-100 hover:bg-[var(--color-primary)] hover:text-white hover:ring-2 hover:ring-[var(--color-gold)]/40"
            >
              <Eye className="h-4 w-4 shrink-0" />
            </button>

            <span className="pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md bg-[var(--color-text)] px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-sm transition-opacity duration-200 group-hover/quick:opacity-100">
              Quick view
            </span>
          </div>
        </div>
      </Link>

      <div className="mt-3 flex flex-1 flex-col gap-1.5 px-1">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-primary)]">
          {product.category}
        </span>
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-semibold leading-snug text-[var(--color-text)] line-clamp-1 transition-colors group-hover:text-[var(--color-primary)]">
            {product.title}
          </h3>
        </Link>
        <Rating value={product.rating} count={product.reviews} />
        <div className="mt-0.5 flex items-baseline gap-2">
          <span className="text-base font-extrabold tracking-tight text-[var(--color-text)]">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <>
              <span className="text-xs text-[var(--color-subtext)] line-through">
                {formatPrice(product.oldPrice)}
              </span>
              <span className="text-[10px] font-semibold text-[var(--color-gold)]">
                Save {formatPrice(product.oldPrice - product.price)}
              </span>
            </>
          )}
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.96 }}
        onClick={() => addToCart(product.id)}
        className="relative mt-3 flex items-center justify-center gap-2 overflow-hidden rounded-md bg-brand-gradient py-2.5 text-xs font-bold text-white shadow-sm transition-shadow hover:shadow-[0_8px_20px_-6px_rgba(76,29,149,0.55)]"
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
        <ShoppingCart className="h-3.5 w-3.5" />
        Add to Cart
      </motion.button>
    </motion.div>
  );
}
