"use client";

import Link from "next/link";
import { useState } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcAmex, FaGooglePlay, FaApple } from "react-icons/fa";
import { ArrowUp, ChevronDown, ShieldCheck, Truck, RotateCcw, Headset, Send } from "lucide-react";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Flash Deals", href: "/shop?sort=deals" },
      { label: "New Arrivals", href: "/shop?sort=new" },
      { label: "Top Selling", href: "/shop?sort=top" },
      { label: "Wishlist", href: "/wishlist" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "Track Order", href: "/track-order" },
      { label: "My Orders", href: "/account/orders" },
      { label: "Returns & Refunds", href: "/account/orders" },
      { label: "Shipping Policy", href: "#" },
      { label: "Contact Us", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "#" },
      { label: "Press & Media", href: "#" },
      { label: "Vendor Signup", href: "#" },
    ],
  },
  {
    title: "My Account",
    links: [
      { label: "Dashboard", href: "/account" },
      { label: "Addresses", href: "/account/addresses" },
      { label: "Wallet & Rewards", href: "/account/wallet" },
      { label: "Coupons", href: "/account/coupons" },
      { label: "Settings", href: "/account/settings" },
    ],
  },
];

const trustBadges = [
  { icon: Truck, label: "Free Delivery" },
  { icon: RotateCcw, label: "30-Day Returns" },
  { icon: ShieldCheck, label: "Secure Checkout" },
  { icon: Headset, label: "24/7 Support" },
];

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10 sm:border-none py-4 sm:py-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between sm:pointer-events-none"
      >
        <h4 className="text-sm font-bold text-white sm:mb-4">{title}</h4>
        <ChevronDown className={`h-4 w-4 sm:hidden transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <ul className={`space-y-2.5 text-sm mt-3 sm:mt-0 sm:block ${open ? "block" : "hidden"}`}>
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="hover:text-white transition-colors">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-[#150E28] text-white/70">
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 lg:px-8 py-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {trustBadges.map((b) => (
            <div key={b.label} className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-[var(--color-gold)]">
                <b.icon className="h-4 w-4" />
              </span>
              <span className="text-xs font-semibold text-white/80">{b.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 lg:px-8 py-8 border-b border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white">Stay in the loop</h3>
            <p className="text-sm text-white/60">Deals, new arrivals, and vendor spotlights — no spam.</p>
          </div>
          <form className="flex w-full sm:w-auto gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 sm:w-64 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none"
            />
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-bold text-white"
            >
              <Send className="h-3.5 w-3.5" /> Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-2 lg:gap-y-0">
        <div className="col-span-1 sm:col-span-2 lg:col-span-2 pb-4 sm:pb-0">
          <span className="text-2xl font-extrabold text-white"> ORAVIO</span>
          <p className="mt-3 text-sm max-w-xs">
            A premium multi-vendor marketplace — thousands of verified sellers, one seamless checkout.
          </p>
          <div className="mt-5 flex gap-3">
            {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[var(--color-primary)] hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <div className="mt-6 hidden sm:block">
            <h4 className="text-sm font-bold text-white mb-3">Download the App</h4>
            <div className="flex flex-col gap-2 max-w-[200px]">
              <a href="#" className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs hover:bg-white/15">
                <FaGooglePlay className="h-4 w-4" /> Get it on Google Play
              </a>
              <a href="#" className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs hover:bg-white/15">
                <FaApple className="h-4 w-4" /> Download on App Store
              </a>
            </div>
          </div>
        </div>

        {columns.map((col) => (
          <FooterColumn key={col.title} title={col.title} links={col.links} />
        ))}

        <div className="sm:hidden pt-4">
          <h4 className="text-sm font-bold text-white mb-3">Download the App</h4>
          <div className="flex flex-col gap-2 max-w-[220px]">
            <a href="#" className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs">
              <FaGooglePlay className="h-4 w-4" /> Get it on Google Play
            </a>
            <a href="#" className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs">
              <FaApple className="h-4 w-4" /> Download on App Store
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span>© 2026 ORAVIO. All Rights Reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms & Conditions</Link>
            <div className="flex gap-1.5 text-xl text-white/70">
              <FaCcVisa />
              <FaCcMastercard />
              <FaCcPaypal />
              <FaCcAmex />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="absolute right-4 sm:right-8 -top-5 flex h-10 w-10 items-center justify-center rounded-full bg-brand-gradient text-white shadow-lg hover:-translate-y-1 transition-transform"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
}
