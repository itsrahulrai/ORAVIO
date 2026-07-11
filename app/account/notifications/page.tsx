import { PackageCheck, Tag, Heart, Wallet, Bell } from "lucide-react";

const notifications = [
  {
    icon: PackageCheck,
    title: "Your order NV-482913 was delivered",
    body: "Package left at front door. Rate your experience anytime.",
    time: "2 hours ago",
    unread: true,
  },
  {
    icon: Tag,
    title: "Flash Deal: 30% off Electronics ends tonight",
    body: "Don't miss out — sale ends at midnight.",
    time: "6 hours ago",
    unread: true,
  },
  {
    icon: Wallet,
    title: "$25 wallet credit added",
    body: "Referral bonus from Jordan K.'s signup.",
    time: "1 day ago",
    unread: false,
  },
  {
    icon: Heart,
    title: "Price drop on an item in your wishlist",
    body: "Luxury Handbag is now 30% off.",
    time: "2 days ago",
    unread: false,
  },
  {
    icon: PackageCheck,
    title: "Order NV-471820 has shipped",
    body: "Estimated delivery in 2-3 business days.",
    time: "4 days ago",
    unread: false,
  },
];

export default function NotificationsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-extrabold text-[var(--color-text)]">Notifications</h1>
        <button className="text-xs font-semibold text-[var(--color-primary)] hover:underline">
          Mark all as read
        </button>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-white divide-y divide-[var(--color-border)]">
        {notifications.map((n, i) => (
          <div key={i} className="flex gap-3 p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
              <n.icon className="h-4 w-4" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-[var(--color-text)]">{n.title}</p>
                {n.unread && <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />}
              </div>
              <p className="text-xs text-[var(--color-subtext)] mt-0.5">{n.body}</p>
              <p className="text-[11px] text-[var(--color-subtext)] mt-1">{n.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 text-xs text-[var(--color-subtext)]">
        <Bell className="h-3.5 w-3.5" /> You&apos;re all caught up — new updates will appear here automatically.
      </div>
    </div>
  );
}
