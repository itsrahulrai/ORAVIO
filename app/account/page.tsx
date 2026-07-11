"use client";

import Link from "next/link";
import Image from "next/image";
import { Package, Heart, Wallet, Star, ArrowRight, MapPin } from "lucide-react";
import { StatCard } from "@/components/account/StatCard";
import { OrderStatusBadge } from "@/components/account/OrderStatusBadge";
import { mockOrders, mockProfile, walletBalance, rewardPoints, mockAddresses } from "@/constants/account";
import { products } from "@/constants/data";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";

export default function AccountDashboardPage() {
  const wishlist = useCartStore((s) => s.wishlist);
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id)).slice(0, 4);
  const recentOrders = mockOrders.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-brand-gradient p-6 sm:p-8 text-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-white/80">Welcome back,</p>
          <h1 className="text-2xl font-extrabold">{mockProfile.fullName.split(" ")[0]} 👋</h1>
          <p className="mt-1 text-xs text-white/70">
            Member since {new Date(mockProfile.memberSince).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </p>
        </div>
        <Link
          href="/shop"
          className="rounded-full bg-white/15 px-5 py-2.5 text-sm font-bold hover:bg-white/25 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Package} label="Total Orders" value={String(mockOrders.length)} />
        <StatCard icon={Heart} label="Wishlist Items" value={String(wishlist.length)} tone="gold" />
        <StatCard icon={Wallet} label="Wallet Balance" value={formatPrice(walletBalance)} tone="success" />
        <StatCard icon={Star} label="Reward Points" value={rewardPoints.toLocaleString()} tone="gold" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-[var(--color-border)] bg-white p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-[var(--color-text)]">Recent Orders</h2>
            <Link href="/account/orders" className="flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)]">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <Link
                key={order.id}
                href={`/account/orders/${order.id}`}
                className="flex items-center justify-between rounded-xl border border-[var(--color-border)] p-3 hover:border-[var(--color-primary)]/40 transition-colors"
              >
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">{order.id}</p>
                  <p className="text-xs text-[var(--color-subtext)]">
                    {new Date(order.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    {" · "}
                    {order.items.length} item{order.items.length > 1 ? "s" : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <OrderStatusBadge status={order.status} />
                  <span className="text-sm font-bold text-[var(--color-text)]">{formatPrice(order.total)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[var(--color-text)]">Default Address</h2>
              <Link href="/account/addresses" className="text-xs font-semibold text-[var(--color-primary)]">
                Manage
              </Link>
            </div>
            {mockAddresses.filter((a) => a.isDefault).map((addr) => (
              <div key={addr.id} className="flex gap-2 text-sm text-[var(--color-subtext)]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--color-primary)] mt-0.5" />
                <span>
                  {addr.street}, {addr.city}, {addr.state} {addr.zip}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[var(--color-text)]">Wishlist</h2>
              <Link href="/wishlist" className="text-xs font-semibold text-[var(--color-primary)]">
                View all
              </Link>
            </div>
            {wishlistedProducts.length === 0 ? (
              <p className="text-xs text-[var(--color-subtext)]">Nothing saved yet.</p>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {wishlistedProducts.map((p) => (
                  <Link key={p.id} href={`/product/${p.slug}`} className="relative aspect-square overflow-hidden rounded-lg">
                    <Image src={p.image} alt={p.title} fill sizes="60px" className="object-cover" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
