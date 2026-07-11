"use client";

import { useState } from "react";
import { Tag, Copy, Check } from "lucide-react";
import { coupons } from "@/constants/data";

export default function CouponsPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(code);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold text-[var(--color-text)]">Your Coupons</h1>
      <p className="text-sm text-[var(--color-subtext)]">
        Copy a code below and apply it at checkout or in your cart.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {coupons.map((coupon) => (
          <div
            key={coupon.code}
            className="relative overflow-hidden rounded-2xl border border-dashed border-[var(--color-primary)]/40 bg-white p-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient text-white">
                <Tag className="h-4 w-4" />
              </span>
              <span className="text-lg font-extrabold tracking-wide text-[var(--color-text)]">{coupon.code}</span>
            </div>
            <p className="text-sm text-[var(--color-subtext)]">{coupon.description}</p>
            {coupon.minOrder > 0 && (
              <p className="text-xs text-[var(--color-subtext)] mt-1">Minimum order: ${coupon.minOrder}</p>
            )}
            <button
              onClick={() => copy(coupon.code)}
              className="mt-4 flex items-center gap-1.5 rounded-full border border-[var(--color-border)] px-4 py-1.5 text-xs font-bold text-[var(--color-text)] hover:border-[var(--color-primary)]"
            >
              {copied === coupon.code ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy Code
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
