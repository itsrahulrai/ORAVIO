"use client";

import { Truck, ShieldCheck, RotateCcw, Headset, BadgeDollarSign } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const features = [
  { icon: Truck, title: "Free Delivery", subtitle: "On orders over $150" },
  { icon: RotateCcw, title: "30 Days Return", subtitle: "Money back guarantee" },
  { icon: ShieldCheck, title: "Secure Payment", subtitle: "100% secure payment" },
  { icon: Headset, title: "24/7 Support", subtitle: "Dedicated support" },
  { icon: BadgeDollarSign, title: "Best Prices", subtitle: "Guaranteed low price" },
];

export function FeaturesSection() {
  const containerRef = useScrollReveal<HTMLDivElement>();

  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pb-8">
      <div
        ref={containerRef}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-5"
      >
        {features.map((f) => (
          <div key={f.title} data-reveal className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg)] text-[var(--color-primary)]">
              <f.icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-bold text-[var(--color-text)]">{f.title}</span>
              <span className="block text-xs text-[var(--color-subtext)]">{f.subtitle}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
