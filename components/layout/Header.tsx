"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  User,
  Heart,
  ShoppingCart,
  Menu,
  LayoutGrid,
  ChevronDown,
} from "lucide-react";
import { TopBar } from "./TopBar";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { navLinks } from "@/constants/data";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = useCartStore((s) => s.cartCount());
  const cartTotal = useCartStore((s) => s.total());
  const wishlistCount = useCartStore((s) => s.wishlist.length);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[#fefeff] border-b border-[var(--color-border)]">
      <TopBar />

      <div className="mx-auto max-w-[1440px] px-4 lg:px-8 py-2.5">
        {/* Top row: logo — search (centered) — actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>

          <Link href="/" className="relative flex items-center shrink-0">
            <Image
              src="/images/logo/logo.png"
              alt="Logo"
              width={320}
              height={90}
              priority
              className="h-12 lg:h-14 w-auto object-contain"
            />
          </Link>

          <form action="/shop" className="hidden lg:flex flex-1 justify-center">
            <div className="flex w-full max-w-2xl items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden transition-all duration-200 focus-within:border-[var(--color-primary)]/60 focus-within:ring-4 focus-within:ring-[var(--color-primary)]/10">
              <input
                type="text"
                name="q"
                placeholder="Search for products, brands and more..."
                className="flex-1 bg-transparent pl-4 pr-2 py-2 text-sm outline-none placeholder:text-[var(--color-subtext)]"
              />
              <button
                type="submit"
                aria-label="Search"
                className="m-1 flex items-center gap-1.5 rounded-full bg-brand-gradient px-5 py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
              >
                <Search className="h-4 w-4" />
                Search
              </button>
            </div>
          </form>

          <div className="ml-auto flex items-center gap-4">
            <Link
              href="/account"
              className="hidden sm:flex items-center gap-1.5 text-[var(--color-text)]"
            >
              <User className="h-5 w-5" />
              <span className="flex flex-col leading-tight text-xs">
                <span className="text-[var(--color-subtext)]">Hello, Sign in</span>
                <span className="flex items-center gap-0.5 font-bold">
                  Account <ChevronDown className="h-3 w-3" />
                </span>
              </span>
            </Link>
            <User className="sm:hidden h-6 w-6 text-[var(--color-text)]" />

            <Link href="/wishlist" className="relative flex items-center gap-1.5 text-[var(--color-text)]">
              <span className="relative">
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-brand-gradient text-[10px] font-bold text-white">
                    {wishlistCount}
                  </span>
                )}
              </span>
              <span className="hidden md:block text-sm font-semibold">Wishlist</span>
            </Link>

            <Link href="/cart" className="relative flex items-center gap-1.5">
              <span className="relative">
                <ShoppingCart className="h-5 w-5 text-[var(--color-text)]" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-brand-gradient text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </span>
              <span className="hidden sm:block text-xs">
                <span className="block text-[var(--color-subtext)]">My Cart</span>
                <span className="font-bold text-[var(--color-text)]">
                  {formatPrice(cartTotal)}
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile search */}
        <form action="/shop" className="lg:hidden mt-2 flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden">
          <input
            type="text"
            name="q"
            placeholder="Search products, brands..."
            className="flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-[var(--color-subtext)]"
          />
          <button
            type="submit"
            aria-label="Search"
            className="m-1 flex items-center justify-center rounded-full bg-brand-gradient px-4 py-2 text-white"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>

        {/* Nav row: All Categories + links */}
        <nav
          onMouseLeave={() => setMegaOpen(false)}
          className="relative hidden lg:flex items-center gap-5 mt-2.5 text-sm font-semibold"
        >
          <button
            onMouseEnter={() => setMegaOpen(true)}
            className="flex items-center gap-1.5 rounded-full bg-brand-gradient px-4 py-2 text-white shrink-0"
          >
            <LayoutGrid className="h-4 w-4" /> All Categories
            <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`} />
          </button>

          <span className="h-4 w-px bg-[var(--color-border)]" />

          <div className="flex items-center gap-5">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative flex items-center gap-1 pb-0.5 transition-colors ${
                    active
                      ? "text-[var(--color-primary)]"
                      : "text-[var(--color-text)] hover:text-[var(--color-primary)]"
                  }`}
                >
                  {link.label}
                  {link.badge && (
                    <span className="rounded-full bg-[var(--color-danger)] px-1.5 py-0.5 text-[9px] font-bold text-white">
                      {link.badge}
                    </span>
                  )}
                  {active && (
                    <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-[var(--color-primary)]" />
                  )}
                </Link>
              );
            })}
          </div>

          <MegaMenu open={megaOpen} />
        </nav>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}