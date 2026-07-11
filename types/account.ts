export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  color?: string;
  size?: string;
}

export interface Order {
  id: string;
  date: string;
  status: "processing" | "shipped" | "delivered" | "cancelled";
  items: OrderItem[];
  total: number;
  address: string;
  payment: string;
}

export interface WalletTransaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  description: string;
  date: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  avatar: string;
  memberSince: string;
}
