"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Check } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/Button";

export function FrequentlyBoughtTogether({
  product,
  companions,
}: {
  product: Product;
  companions: Product[];
}) {
  const addToCart = useCartStore((s) => s.addToCart);
  const bundle = [product, ...companions].slice(0, 3);
  const [selected, setSelected] = useState<string[]>(bundle.map((p) => p.id));
  const [added, setAdded] = useState(false);

  if (companions.length === 0) return null;

  const total = bundle.filter((p) => selected.includes(p.id)).reduce((sum, p) => sum + p.price, 0);

  const toggle = (id: string) => {
    if (id === product.id) return; // main product always included
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const addAll = () => {
    bundle.filter((p) => selected.includes(p.id)).forEach((p) => addToCart(p.id, 1));
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="mt-8 rounded-2xl border border-[var(--color-border)] bg-white p-5">
      <h2 className="text-sm font-bold text-[var(--color-text)] mb-4">Frequently Bought Together</h2>
      <div className="flex flex-wrap items-center gap-3">
        {bundle.map((p, i) => (
          <div key={p.id} className="flex items-center gap-3">
            <label className="flex flex-col items-center gap-2 cursor-pointer">
              <div className="relative">
                <div className="relative h-20 w-20 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]">
                  <Image src={p.image} alt={p.title} fill sizes="80px" className="object-cover" />
                </div>
                <input
                  type="checkbox"
                  checked={selected.includes(p.id)}
                  onChange={() => toggle(p.id)}
                  disabled={p.id === product.id}
                  className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded accent-[var(--color-primary)]"
                />
              </div>
              <Link href={`/product/${p.slug}`} className="text-xs font-semibold text-[var(--color-text)] text-center max-w-[90px] line-clamp-2 hover:text-[var(--color-primary)]">
                {p.title}
              </Link>
              <span className="text-xs font-bold text-[var(--color-text)]">{formatPrice(p.price)}</span>
            </label>
            {i < bundle.length - 1 && <Plus className="h-4 w-4 text-[var(--color-subtext)]" />}
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--color-border)] pt-4">
        <div>
          <p className="text-xs text-[var(--color-subtext)]">Total for {selected.length} items</p>
          <p className="text-lg font-extrabold text-[var(--color-text)]">{formatPrice(total)}</p>
        </div>
        <Button onClick={addAll} className="ml-auto">
          {added ? (
            <>
              <Check className="h-4 w-4" /> Added
            </>
          ) : (
            "Add Selected to Cart"
          )}
        </Button>
      </div>
    </section>
  );
}
