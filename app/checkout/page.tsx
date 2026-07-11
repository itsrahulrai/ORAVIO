"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CreditCard, Wallet, Truck as TruckIcon } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/footer/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/useCartStore";
import { products } from "@/constants/data";
import { formatPrice, cn, generateOrderId } from "@/lib/utils";

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  address: z.string().min(5, "Enter your street address"),
  city: z.string().min(2, "Enter your city"),
  zip: z.string().min(3, "Enter a valid postal code"),
});
type FormValues = z.infer<typeof schema>;

const paymentMethods = [
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "wallet", label: "Digital Wallet", icon: Wallet },
  { id: "cod", label: "Cash on Delivery", icon: TruckIcon },
];

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal());
  const discount = useCartStore((s) => s.discountAmount());
  const total = useCartStore((s) => s.total());
  const appliedCoupon = useCartStore((s) => s.appliedCoupon);
  const clearCart = useCartStore((s) => s.clearCart);

  const [payment, setPayment] = useState("card");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const shipping = subtotal > 150 ? 0 : 9.99;
  const grandTotal = +(total + shipping).toFixed(2);

  const onSubmit = () => {
    const orderId = generateOrderId();
    clearCart();
    router.push(`/track-order?order=${orderId}&placed=1`);
  };

  const detailedItems = items
    .map((item) => ({ item, product: products.find((p) => p.id === item.productId) }))
    .filter((x) => x.product);

  return (
    <>
      <Header />
      <main className="flex-1 mx-auto max-w-[1440px] w-full px-4 lg:px-8 py-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
        <h1 className="text-2xl font-extrabold text-[var(--color-text)] mb-6">Checkout</h1>

        {detailedItems.length === 0 ? (
          <p className="text-sm text-[var(--color-subtext)]">
            Your cart is empty. <a href="/shop" className="text-[var(--color-primary)] font-semibold">Go shopping →</a>
          </p>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            noValidate
          >
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
                <h3 className="text-sm font-bold text-[var(--color-text)] mb-4">Shipping Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: "fullName" as const, label: "Full Name", span: 2 },
                    { name: "email" as const, label: "Email Address", span: 1 },
                    { name: "phone" as const, label: "Phone Number", span: 1 },
                    { name: "address" as const, label: "Street Address", span: 2 },
                    { name: "city" as const, label: "City", span: 1 },
                    { name: "zip" as const, label: "Postal Code", span: 1 },
                  ].map((field) => (
                    <div key={field.name} className={field.span === 2 ? "sm:col-span-2" : ""}>
                      <label className="block text-xs font-semibold text-[var(--color-subtext)] mb-1.5">
                        {field.label}
                      </label>
                      <input
                        {...register(field.name)}
                        className="w-full rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
                      />
                      {errors[field.name] && (
                        <p className="mt-1 text-xs text-[var(--color-danger)]">
                          {errors[field.name]?.message}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
                <h3 className="text-sm font-bold text-[var(--color-text)] mb-4">Payment Method</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {paymentMethods.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPayment(m.id)}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-colors",
                        payment === m.id
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5"
                          : "border-[var(--color-border)] hover:border-[var(--color-primary)]/40"
                      )}
                    >
                      <m.icon className="h-5 w-5 text-[var(--color-primary)]" />
                      <span className="text-xs font-semibold text-[var(--color-text)]">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
                <h3 className="text-sm font-bold text-[var(--color-text)] mb-4">Order Summary</h3>
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1 mb-3">
                  {detailedItems.map(({ item, product }) => (
                    <div key={`${item.productId}-${item.color}-${item.size}`} className="flex justify-between text-xs">
                      <span className="text-[var(--color-subtext)] line-clamp-1 max-w-[65%]">
                        {product!.title} × {item.quantity}
                      </span>
                      <span className="font-semibold text-[var(--color-text)]">
                        {formatPrice(product!.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 text-sm border-t border-[var(--color-border)] pt-3">
                  <div className="flex justify-between text-[var(--color-subtext)]">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[var(--color-success)]">
                      <span>Discount ({appliedCoupon?.code})</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[var(--color-subtext)]">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-[var(--color-text)] border-t border-[var(--color-border)] pt-2">
                    <span>Total</span>
                    <span>{formatPrice(grandTotal)}</span>
                  </div>
                </div>
                <Button type="submit" size="lg" className="w-full mt-4">
                  Place Order
                </Button>
              </div>
            </div>
          </form>
        )}
      </main>
      <Footer />
    </>
  );
}
