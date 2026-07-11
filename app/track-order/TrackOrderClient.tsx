"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { PackageCheck, PackageSearch, Truck, Home, CheckCircle2, Search } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/footer/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import type { TrackingStep } from "@/types";
import { getEstimatedDeliveryLabel } from "@/lib/utils";

const steps: { key: TrackingStep["status"]; label: string; icon: typeof PackageCheck }[] = [
  { key: "placed", label: "Order Placed", icon: PackageCheck },
  { key: "packed", label: "Packed", icon: PackageSearch },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "out_for_delivery", label: "Out for Delivery", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Home },
];

function buildTimeline(orderId: string): TrackingStep[] {
  // Deterministic pseudo-progress based on order id so re-searching the same id is stable.
  const hash = orderId.split("").reduce((sum, c) => sum + c.charCodeAt(0), 0);
  const progressIndex = hash % steps.length;
  const today = new Date();

  return steps.map((step, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (steps.length - i));
    return {
      status: step.key,
      label: step.label,
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      done: i <= progressIndex,
    };
  });
}

function TrackOrderInner() {
  const searchParams = useSearchParams();
  const [orderId, setOrderId] = useState(searchParams.get("order") ?? "");
  const [searched, setSearched] = useState(Boolean(searchParams.get("order")));
  const justPlaced = searchParams.get("placed") === "1";

  const timeline = orderId ? buildTimeline(orderId) : [];

  return (
    <>
      <Header />
      <main className="flex-1 mx-auto max-w-3xl w-full px-4 lg:px-8 py-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Track Order" }]} />
        <h1 className="text-2xl font-extrabold text-[var(--color-text)] mb-2">Track Your Order</h1>
        <p className="text-sm text-[var(--color-subtext)] mb-6">
          Enter your order ID to see live shipping status.
        </p>

        {justPlaced && (
          <div className="mb-6 flex items-center gap-2 rounded-xl bg-[var(--color-success)]/10 px-4 py-3 text-sm font-semibold text-[var(--color-success)]">
            <CheckCircle2 className="h-4 w-4" /> Order placed successfully! Your ID is {orderId}.
          </div>
        )}

        <div className="flex gap-2 mb-8">
          <input
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. NV-482913"
            className="flex-1 rounded-full border border-[var(--color-border)] px-5 py-3 text-sm outline-none focus:border-[var(--color-primary)]"
          />
          <Button onClick={() => setSearched(Boolean(orderId))}>
            <Search className="h-4 w-4" /> Track
          </Button>
        </div>

        {searched && orderId ? (
          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs text-[var(--color-subtext)]">Order ID</p>
                <p className="text-lg font-bold text-[var(--color-text)]">{orderId}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[var(--color-subtext)]">Estimated Delivery</p>
                <p className="text-lg font-bold text-[var(--color-text)]">
                  {getEstimatedDeliveryLabel(2)}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0">
              <div className="relative flex justify-between min-w-[440px] sm:min-w-0">
                <div className="absolute left-0 right-0 top-5 h-0.5 bg-[var(--color-border)]" />
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(timeline.filter((t) => t.done).length - 1) * (100 / (steps.length - 1))}%`,
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute left-0 top-5 h-0.5 bg-brand-gradient"
                />
                {timeline.map((step, i) => {
                  const Icon = steps[i].icon;
                  return (
                    <div key={step.status} className="relative z-10 flex flex-col items-center gap-2 text-center w-1/5">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                          step.done
                            ? "bg-brand-gradient border-transparent text-white"
                            : "bg-white border-[var(--color-border)] text-[var(--color-subtext)]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--color-text)] leading-tight">
                        {step.label}
                      </span>
                      <span className="text-[10px] text-[var(--color-subtext)]">{step.date}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          searched && (
            <p className="text-sm text-[var(--color-subtext)]">Enter an order ID above to see its status.</p>
          )
        )}
      </main>
      <Footer />
    </>
  );
}

export default function TrackOrderClient() {
  return <TrackOrderInner />;
}
