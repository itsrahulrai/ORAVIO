"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/footer/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/products/ProductCard";
import { useCartStore } from "@/store/useCartStore";
import { products } from "@/constants/data";

export default function WishlistPage() {
  const wishlist = useCartStore((s) => s.wishlist);
  const wishlisted = products.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <Header />
      <main className="flex-1 mx-auto max-w-[1440px] w-full px-4 lg:px-8 py-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
        <h1 className="text-2xl font-extrabold text-[var(--color-text)] mb-6">
          Your Wishlist <span className="text-sm font-medium text-[var(--color-subtext)]">({wishlisted.length})</span>
        </h1>

        {wishlisted.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--color-border)] py-20 text-center">
            <Heart className="h-12 w-12 text-[var(--color-subtext)] mb-3" />
            <p className="text-lg font-bold text-[var(--color-text)]">Your wishlist is empty</p>
            <p className="text-sm text-[var(--color-subtext)] mt-1 mb-5">
              Tap the heart icon on any product to save it here.
            </p>
            <Link href="/shop">
              <Button>Browse Products</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {wishlisted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
