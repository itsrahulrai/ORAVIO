import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { CreditCard, MapPin, PackageCheck, Truck, Home, PackageSearch } from "lucide-react";
import { OrderStatusBadge } from "@/components/account/OrderStatusBadge";
import { getOrderById, mockOrders } from "@/constants/account";
import { products } from "@/constants/data";
import { formatPrice } from "@/lib/utils";

export function generateStaticParams() {
  return mockOrders.map((o) => ({ id: o.id }));
}

const statusOrder = ["processing", "shipped", "delivered"] as const;
const steps = [
  { key: "processing", label: "Order Placed", icon: PackageSearch },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Home },
];

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = getOrderById(id);
  if (!order) notFound();

  const currentIndex =
    order.status === "cancelled" ? -1 : statusOrder.indexOf(order.status as (typeof statusOrder)[number]);

  const detailedItems = order.items
    .map((item) => ({ item, product: products.find((p) => p.id === item.productId) }))
    .filter((x) => x.product);

  const subtotal = detailedItems.reduce((sum, { item, product }) => sum + product!.price * item.quantity, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/account/orders" className="text-xs font-semibold text-[var(--color-primary)] hover:underline">
            ← Back to orders
          </Link>
          <h1 className="mt-1 text-xl font-extrabold text-[var(--color-text)]">Order {order.id}</h1>
          <p className="text-xs text-[var(--color-subtext)]">
            Placed on {new Date(order.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      {order.status !== "cancelled" ? (
        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6">
          <div className="relative flex justify-between max-w-lg mx-auto">
            <div className="absolute left-0 right-0 top-5 h-0.5 bg-[var(--color-border)]" />
            <div
              className="absolute left-0 top-5 h-0.5 bg-brand-gradient transition-all duration-700"
              style={{ width: `${(Math.max(currentIndex, 0) / (steps.length - 1)) * 100}%` }}
            />
            {steps.map((step, i) => (
              <div key={step.key} className="relative z-10 flex flex-col items-center gap-2 text-center w-1/3">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 ${
                    i <= currentIndex
                      ? "bg-brand-gradient border-transparent text-white"
                      : "bg-white border-[var(--color-border)] text-[var(--color-subtext)]"
                  }`}
                >
                  <step.icon className="h-4 w-4" />
                </span>
                <span className="text-[11px] font-semibold text-[var(--color-text)]">{step.label}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link
              href={`/track-order?order=${order.id}`}
              className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
            >
              View full tracking →
            </Link>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/5 p-5 text-sm text-[var(--color-danger)] font-semibold">
          This order was cancelled.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-[var(--color-border)] bg-white p-5">
          <h2 className="text-sm font-bold text-[var(--color-text)] mb-4">Items</h2>
          <div className="space-y-3">
            {detailedItems.map(({ item, product }) => (
              <div key={product!.id} className="flex items-center gap-3">
                <Link href={`/product/${product!.slug}`} className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[var(--color-bg)]">
                  <Image src={product!.image} alt={product!.title} fill sizes="64px" className="object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${product!.slug}`} className="text-sm font-bold text-[var(--color-text)] hover:text-[var(--color-primary)] line-clamp-1">
                    {product!.title}
                  </Link>
                  <p className="text-xs text-[var(--color-subtext)]">Qty: {item.quantity}</p>
                </div>
                <span className="text-sm font-bold text-[var(--color-text)]">
                  {formatPrice(product!.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 text-sm">
            <h2 className="text-sm font-bold text-[var(--color-text)] mb-3">Payment & Shipping</h2>
            <p className="flex items-center gap-2 text-[var(--color-subtext)] mb-2">
              <CreditCard className="h-4 w-4 text-[var(--color-primary)]" /> {order.payment}
            </p>
            <p className="flex items-start gap-2 text-[var(--color-subtext)]">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--color-primary)] mt-0.5" /> {order.address}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 text-sm">
            <h2 className="text-sm font-bold text-[var(--color-text)] mb-3">Order Summary</h2>
            <div className="space-y-1.5 text-[var(--color-subtext)]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{subtotal > 150 ? "Free" : formatPrice(9.99)}</span>
              </div>
              <div className="flex justify-between font-extrabold text-[var(--color-text)] border-t border-[var(--color-border)] pt-2 mt-1">
                <span>Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--color-border)] py-2.5 text-xs font-bold text-[var(--color-text)] hover:border-[var(--color-primary)]">
              <PackageCheck className="h-4 w-4" /> Download Invoice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
