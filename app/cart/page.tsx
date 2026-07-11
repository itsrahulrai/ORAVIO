"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, Tag, ShoppingBag, ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/footer/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/useCartStore";
import { products, coupons } from "@/constants/data";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const removeCoupon = useCartStore((s) => s.removeCoupon);
  const appliedCoupon = useCartStore((s) => s.appliedCoupon);
  const couponError = useCartStore((s) => s.couponError);
  const subtotal = useCartStore((s) => s.subtotal());
  const discount = useCartStore((s) => s.discountAmount());
  const total = useCartStore((s) => s.total());

  const [code, setCode] = useState("");

  const detailedItems = items
    .map((item) => ({ item, product: products.find((p) => p.id === item.productId) }))
    .filter((x) => x.product);

  return (
    <>
      <Header />
      <main className="flex-1 mx-auto max-w-[1440px] w-full px-4 lg:px-8 py-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
        <h1 className="text-2xl font-extrabold text-[var(--color-text)] mb-6">Your Cart</h1>

        {detailedItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--color-border)] py-20 text-center">
            <ShoppingBag className="h-12 w-12 text-[var(--color-subtext)] mb-3" />
            <p className="text-lg font-bold text-[var(--color-text)]">Your cart is empty</p>
            <p className="text-sm text-[var(--color-subtext)] mt-1 mb-5">
              Looks like you haven&apos;t added anything yet.
            </p>
            <Link href="/shop">
              <Button>Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-3">
              {detailedItems.map(({ item, product }) => (
                <div
                  key={`${item.productId}-${item.color}-${item.size}`}
                  className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-4"
                >
                  <Link href={`/product/${product!.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[var(--color-bg)]">
                    <Image src={product!.image} alt={product!.title} fill sizes="96px" className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-3">
                      <div>
                        <Link href={`/product/${product!.slug}`} className="text-sm font-bold text-[var(--color-text)] hover:text-[var(--color-primary)]">
                          {product!.title}
                        </Link>
                        <p className="text-xs text-[var(--color-subtext)] mt-1">
                          {item.color && (
                            <span
                              className="inline-block h-3 w-3 rounded-full align-middle mr-1 border border-[var(--color-border)]"
                              style={{ backgroundColor: item.color }}
                            />
                          )}
                          {item.size && <span>Size: {item.size}</span>}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.productId, item.color, item.size)}
                        aria-label="Remove item"
                        className="text-[var(--color-subtext)] hover:text-[var(--color-danger)]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center rounded-full border border-[var(--color-border)]">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1, item.color, item.size)}
                          className="flex h-7 w-7 items-center justify-center"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1, item.color, item.size)}
                          className="flex h-7 w-7 items-center justify-center"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[var(--color-text)]">
                        {formatPrice(product!.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
                <h3 className="text-sm font-bold text-[var(--color-text)] mb-3">Have a coupon?</h3>
                <div className="flex gap-2">
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Enter coupon code"
                    className="flex-1 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
                  />
                  <button
                    onClick={() => applyCoupon(code)}
                    className="rounded-full bg-brand-gradient px-4 py-2 text-sm font-bold text-white"
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <div className="mt-3 flex items-center justify-between rounded-lg bg-[var(--color-success)]/10 px-3 py-2 text-xs text-[var(--color-success)]">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {appliedCoupon.code} applied — {appliedCoupon.description}
                    </span>
                    <button onClick={removeCoupon} aria-label="Remove coupon">
                      <XCircle className="h-4 w-4" />
                    </button>
                  </div>
                )}
                {couponError && !appliedCoupon && (
                  <p className="mt-2 text-xs text-[var(--color-danger)]">{couponError}</p>
                )}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {coupons.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => setCode(c.code)}
                      className="flex items-center gap-1 rounded-full border border-[var(--color-border)] px-2.5 py-1 text-[10px] font-semibold text-[var(--color-subtext)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                    >
                      <Tag className="h-3 w-3" /> {c.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
                <h3 className="text-sm font-bold text-[var(--color-text)] mb-4">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[var(--color-subtext)]">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[var(--color-success)]">
                      <span>Discount</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[var(--color-subtext)]">
                    <span>Shipping</span>
                    <span>{subtotal > 150 ? "Free" : formatPrice(9.99)}</span>
                  </div>
                  <div className="border-t border-[var(--color-border)] pt-2 flex justify-between text-base font-extrabold text-[var(--color-text)]">
                    <span>Total</span>
                    <span>{formatPrice(subtotal > 150 ? total : total + 9.99)}</span>
                  </div>
                </div>
                <Link href="/checkout">
                  <Button size="lg" className="w-full mt-4">
                    Proceed to Checkout <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
