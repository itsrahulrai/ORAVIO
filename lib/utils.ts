import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function getDiscountPercent(price: number, oldPrice?: number) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function generateOrderId() {
  return `NV-${Math.floor(100000 + Math.random() * 900000)}`;
}

export function getEstimatedDeliveryLabel(daysFromNow = 2) {
  const date = new Date(Date.now() + daysFromNow * 86400000);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
