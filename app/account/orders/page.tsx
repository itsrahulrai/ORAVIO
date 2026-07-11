"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, PackageX } from "lucide-react";
import { OrderStatusBadge } from "@/components/account/OrderStatusBadge";
import { mockOrders } from "@/constants/account";
import { formatPrice, cn } from "@/lib/utils";
import type { Order } from "@/types/account";

const statusFilters: (Order["status"] | "all")[] = ["all", "processing", "shipped", "delivered", "cancelled"];

export default function OrdersPage() {
  const [status, setStatus] = useState<Order["status"] | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return mockOrders.filter((o) => {
      if (status !== "all" && o.status !== status) return false;
      if (query && !o.id.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [status, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-xl font-extrabold text-[var(--color-text)]">My Orders</h1>
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-subtext)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order ID..."
            className="w-full sm:w-56 rounded-full border border-[var(--color-border)] bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {statusFilters.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={cn(
              "whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold capitalize transition-colors",
              status === s
                ? "border-transparent bg-brand-gradient text-white"
                : "border-[var(--color-border)] text-[var(--color-text)]"
            )}
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--color-border)] py-16 text-center">
          <PackageX className="h-10 w-10 text-[var(--color-subtext)] mb-3" />
          <p className="font-bold text-[var(--color-text)]">No orders found</p>
          <p className="text-sm text-[var(--color-subtext)]">Try a different status or search term.</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-[var(--color-border)] bg-white overflow-hidden">
          <div className="hidden sm:grid grid-cols-5 gap-4 px-5 py-3 text-xs font-bold uppercase tracking-wide text-[var(--color-subtext)] border-b border-[var(--color-border)]">
            <span>Order ID</span>
            <span>Date</span>
            <span>Items</span>
            <span>Status</span>
            <span className="text-right">Total</span>
          </div>
          {filtered.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.id}`}
              className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-4 px-5 py-4 text-sm border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-bg)] transition-colors"
            >
              <span className="font-bold text-[var(--color-text)]">{order.id}</span>
              <span className="text-[var(--color-subtext)]">
                {new Date(order.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </span>
              <span className="text-[var(--color-subtext)] hidden sm:block">
                {order.items.length} item{order.items.length > 1 ? "s" : ""}
              </span>
              <span>
                <OrderStatusBadge status={order.status} />
              </span>
              <span className="text-right font-bold text-[var(--color-text)]">{formatPrice(order.total)}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
