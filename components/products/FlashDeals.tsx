import { Zap } from "lucide-react";
import { flashDeals } from "@/constants/data";
import { ProductCard } from "./ProductCard";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FlashDeals() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <h2 className="flex items-center gap-1.5 text-xl sm:text-2xl font-extrabold text-[var(--color-text)]">
            <Zap className="h-5 w-5 fill-[var(--color-accent)] text-[var(--color-accent)]" />
            Flash Deals
          </h2>
          <span className="hidden sm:flex items-center gap-2 text-xs font-semibold text-[var(--color-subtext)]">
            Ends in
          </span>
          <CountdownTimer hours={50} />
        </div>
        <Link href="/deals" className="group hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary)]">
          View All Deals
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {flashDeals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
