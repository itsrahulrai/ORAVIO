import { create } from "zustand";
import { persist } from "zustand/middleware";
import { products, coupons } from "@/constants/data";
import type { CartItem, Coupon } from "@/types";

interface CartState {
  items: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  appliedCoupon: Coupon | null;
  couponError: string | null;
  addToCart: (productId: string, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (productId: string, color?: string, size?: string) => void;
  updateQuantity: (productId: string, quantity: number, color?: string, size?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  addRecentlyViewed: (productId: string) => void;
  applyCoupon: (code: string) => void;
  removeCoupon: () => void;
  cartCount: () => number;
  subtotal: () => number;
  discountAmount: () => number;
  total: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      wishlist: [],
      recentlyViewed: [],
      appliedCoupon: null,
      couponError: null,

      addToCart: (productId, quantity = 1, color, size) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.productId === productId && i.color === color && i.size === size
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i === existing ? { ...i, quantity: i.quantity + quantity } : i
              ),
            };
          }
          return { items: [...state.items, { productId, quantity, color, size }] };
        });
      },

      removeFromCart: (productId, color, size) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.color === color && i.size === size)
          ),
        }));
      },

      updateQuantity: (productId, quantity, color, size) => {
        set((state) => ({
          items: state.items
            .map((i) =>
              i.productId === productId && i.color === color && i.size === size
                ? { ...i, quantity: Math.max(1, quantity) }
                : i
            )
            .filter((i) => i.quantity > 0),
        }));
      },

      clearCart: () => set({ items: [], appliedCoupon: null, couponError: null }),

      toggleWishlist: (productId) => {
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        }));
      },

      isWishlisted: (productId) => get().wishlist.includes(productId),

      addRecentlyViewed: (productId) => {
        set((state) => ({
          recentlyViewed: [productId, ...state.recentlyViewed.filter((id) => id !== productId)].slice(0, 12),
        }));
      },

      applyCoupon: (code) => {
        const normalized = code.trim().toUpperCase();
        const found = coupons.find((c) => c.code === normalized);
        const subtotal = get().subtotal();
        if (!found) {
          set({ couponError: "Invalid coupon code.", appliedCoupon: null });
          return;
        }
        if (subtotal < found.minOrder) {
          set({
            couponError: `Spend at least $${found.minOrder} to use ${found.code}.`,
            appliedCoupon: null,
          });
          return;
        }
        set({ appliedCoupon: found, couponError: null });
      },

      removeCoupon: () => set({ appliedCoupon: null, couponError: null }),

      cartCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      subtotal: () =>
        get().items.reduce((sum, i) => {
          const product = products.find((p) => p.id === i.productId);
          return sum + (product ? product.price * i.quantity : 0);
        }, 0),

      discountAmount: () => {
        const coupon = get().appliedCoupon;
        const subtotal = get().subtotal();
        if (!coupon) return 0;
        if (coupon.type === "percent") return +(subtotal * (coupon.value / 100)).toFixed(2);
        return Math.min(coupon.value, subtotal);
      },

      total: () => +(get().subtotal() - get().discountAmount()).toFixed(2),
    }),
    { name: "novara-cart" }
  )
);
