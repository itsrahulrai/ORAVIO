import type { Order, WalletTransaction, Address, UserProfile } from "@/types/account";

export const mockProfile: UserProfile = {
  fullName: "Alex Morgan",
  email: "alex.morgan@example.com",
  phone: "+1 (555) 019-2834",
  avatar:
    "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=300&auto=format&fit=crop",
  memberSince: "2024-02-11",
};

export const mockAddresses: Address[] = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "Alex Morgan",
    phone: "+1 (555) 019-2834",
    street: "482 Maple Grove Ave",
    city: "Austin",
    state: "TX",
    zip: "73301",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Office",
    fullName: "Alex Morgan",
    phone: "+1 (555) 019-2834",
    street: "120 Commerce Plaza, Suite 400",
    city: "Austin",
    state: "TX",
    zip: "73344",
    isDefault: false,
  },
];

export const mockOrders: Order[] = [
  {
    id: "NV-482913",
    date: "2026-07-02",
    status: "delivered",
    items: [
      { productId: "fd-1", quantity: 1 },
      { productId: "bs-4", quantity: 2 },
    ],
    total: 331,
    address: "482 Maple Grove Ave, Austin, TX 73301",
    payment: "Visa •••• 4291",
  },
  {
    id: "NV-471820",
    date: "2026-06-21",
    status: "shipped",
    items: [{ productId: "bs-1", quantity: 1 }],
    total: 699,
    address: "482 Maple Grove Ave, Austin, TX 73301",
    payment: "Cash on Delivery",
  },
  {
    id: "NV-460114",
    date: "2026-06-02",
    status: "processing",
    items: [
      { productId: "mp-5", quantity: 1 },
      { productId: "mp-4", quantity: 1 },
    ],
    total: 528,
    address: "120 Commerce Plaza, Suite 400, Austin, TX 73344",
    payment: "Visa •••• 4291",
  },
  {
    id: "NV-448902",
    date: "2026-05-14",
    status: "cancelled",
    items: [{ productId: "bs-3", quantity: 1 }],
    total: 59,
    address: "482 Maple Grove Ave, Austin, TX 73301",
    payment: "Visa •••• 4291",
  },
  {
    id: "NV-431290",
    date: "2026-04-30",
    status: "delivered",
    items: [
      { productId: "fd-5", quantity: 1 },
      { productId: "mp-3", quantity: 1 },
      { productId: "mp-6", quantity: 1 },
    ],
    total: 162,
    address: "482 Maple Grove Ave, Austin, TX 73301",
    payment: "Cash on Delivery",
  },
];

export const mockWalletTransactions: WalletTransaction[] = [
  { id: "tx-1", type: "credit", amount: 25, description: "Referral bonus — Jordan K. signed up", date: "2026-07-05" },
  { id: "tx-2", type: "debit", amount: 15, description: "Applied to order NV-482913", date: "2026-07-02" },
  { id: "tx-3", type: "credit", amount: 50, description: "Cashback — June promotion", date: "2026-06-25" },
  { id: "tx-4", type: "credit", amount: 10, description: "Order NV-471820 refund adjustment", date: "2026-06-22" },
  { id: "tx-5", type: "debit", amount: 20, description: "Applied to order NV-460114", date: "2026-06-02" },
];

export const getOrderById = (id: string) => mockOrders.find((o) => o.id === id);

export const rewardPoints = 1240;
export const walletBalance = mockWalletTransactions.reduce(
  (sum, tx) => sum + (tx.type === "credit" ? tx.amount : -tx.amount),
  0
);
