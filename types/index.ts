export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  brand: string;
  vendor: string;
  images: string[];
  image: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  reviewsList?: Review[];
  badge?: "new" | "sale" | "hot";
  description: string;
  specs?: { label: string; value: string }[];
  colors?: string[];
  sizes?: string[];
  stock: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  items: number;
  image?: string;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
}

export interface Banner {
  id: string;
  image: string;
}

export interface HeroSlide {
  id: string;
  image: string;
}

export interface Coupon {
  code: string;
  type: "percent" | "flat";
  value: number;
  minOrder: number;
  description: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  color?: string;
  size?: string;
}

export type OrderStatus = "placed" | "packed" | "shipped" | "out_for_delivery" | "delivered";

export interface TrackingStep {
  status: OrderStatus;
  label: string;
  date: string;
  done: boolean;
}
