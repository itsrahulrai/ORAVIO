"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  Package,
  MapPin,
  Wallet,
  Heart,
  Bell,
  Ticket,
  Settings,
  LogOut,
  Star,
} from "lucide-react";
import { mockProfile } from "@/constants/account";
import { cn } from "@/lib/utils";

const links = [
  { href: "/account", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/account/orders", label: "My Orders", icon: Package },
  { href: "/account/addresses", label: "Addresses", icon: MapPin },
  { href: "/account/wallet", label: "Wallet & Rewards", icon: Wallet },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/reviews", label: "Reviews & Ratings", icon: Star },
  { href: "/account/notifications", label: "Notifications", icon: Bell },
  { href: "/account/coupons", label: "Coupons", icon: Ticket },
  { href: "/account/settings", label: "Settings", icon: Settings },
];

export function AccountSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 mb-4">
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
            <Image src={mockProfile.avatar} alt={mockProfile.fullName} fill sizes="48px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <p className="font-bold text-[var(--color-text)] truncate">{mockProfile.fullName}</p>
            <p className="text-xs text-[var(--color-subtext)] truncate">{mockProfile.email}</p>
          </div>
        </div>
      </div>

      <nav className="rounded-2xl border border-[var(--color-border)] bg-white p-2 flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
        {links.map((link) => {
          const active = link.exact ? pathname === link.href : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                active
                  ? "bg-brand-gradient text-white"
                  : "text-[var(--color-text)] hover:bg-[var(--color-bg)]"
              )}
            >
              <link.icon className="h-4 w-4 shrink-0" />
              {link.label}
            </Link>
          );
        })}
        <button className="flex items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[var(--color-danger)] hover:bg-[var(--color-danger)]/5">
          <LogOut className="h-4 w-4 shrink-0" />
          Logout
        </button>
      </nav>
    </aside>
  );
}
