import { moreProducts } from "@/constants/data";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShieldCheck, RotateCcw, Wallet, CreditCard, Headset } from "lucide-react";

const trust = [
  { icon: ShieldCheck, label: "100% Original", sub: "Quality Products" },
  { icon: RotateCcw, label: "Easy Returns", sub: "Hassle free returns" },
  { icon: Wallet, label: "Secure Shopping", sub: "Your data is safe" },
  { icon: CreditCard, label: "Pay On Delivery", sub: "Cash on delivery" },
  { icon: Headset, label: "Exclusive Support", sub: "24/7 customer support" },
];

export function MoreProducts() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pb-8">
      <SectionHeading title="More To Love" href="/shop" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 mb-8">
        {moreProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-5">
        {trust.map((t) => (
          <div key={t.label} className="flex flex-col items-center text-center gap-1.5">
            <t.icon className="h-5 w-5 text-[var(--color-primary)]" />
            <span className="text-xs font-bold text-[var(--color-text)]">{t.label}</span>
            <span className="text-[10px] text-[var(--color-subtext)]">{t.sub}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
