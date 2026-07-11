# ORAVIO — Premium Multi-Vendor Marketplace

Production-ready Next.js 15 (App Router) + TypeScript + Tailwind CSS ecommerce frontend with real shopping, blog, and account flows — not just a static homepage.

## Stack
Next.js 15 · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP (ScrollTrigger) · Swiper.js
Lucide React · React Icons · React Hook Form + Zod · Zustand (persisted) · TanStack Query

## Getting started
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build
```bash
npm run build
npm start
```

## Pages
**Shopping**
- `/` — homepage
- `/shop` — filters (category, brand, price, rating), sort, pagination, search
- `/product/[slug]` — gallery, variants, qty, add-to-cart/buy-now/wishlist, SKU/stock/brand row, specs + reviews tabs, **Frequently Bought Together** bundle, related products, **Recently Viewed**, sticky mobile add-to-cart bar
- `/cart`, `/checkout`, `/track-order`, `/wishlist`

**Blog**
- `/blog` — category filter, search, featured post layout
- `/blog/[slug]` — full article, author bio, share buttons, related articles

**Account Dashboard** (`/account`)
- `/account` — stats (orders, wishlist, wallet, reward points), recent orders, default address, wishlist preview
- `/account/orders` — searchable/filterable order list
- `/account/orders/[id]` — order detail with mini tracking timeline, items, invoice summary
- `/account/addresses` — add/edit/delete/set-default (local state)
- `/account/wallet` — balance, reward points, gift card redemption UI, transaction history
- `/account/settings` — profile form + change password (React Hook Form + Zod)
- `/account/reviews`, `/account/notifications`, `/account/coupons` — supporting pages

## State & data
- `store/useCartStore.ts` — Zustand (persisted to localStorage): cart items/variants, wishlist, recently-viewed, coupon validation/discount math
- `constants/data.ts` — 17 products (images, specs, reviews, variants, stock), categories, brands, coupons
- `constants/blog.ts` — 6 full blog posts with real body copy, categories, tags, related-post logic
- `constants/account.ts` — mock profile, addresses, orders, wallet transactions

## Design system
- Deep violet → royal purple → magenta gradient (`#4C1D95 → #C026D3`) with an antique-gold accent (`#D4AF37`) for ratings/premium badges.
- Inter, weights 400–800. Fully responsive 320px → 1920px.

## Fixed this round
- **Filter bug**: the homepage's "Women's/Men's Fashion" cards linked to a `category` value that didn't match any product, so they always returned zero results. Fixed to point at the real category.
- Shop filters now re-sync when navigating between category cards (previously only read the URL on first load).
- "You may also like" on product pages no longer disappears when a category has few items — it tops up with other products instead.
- Mobile: always-visible header search bar, mobile category quick-filter chips on `/shop`, horizontally-scrollable order-tracking timeline on small screens.
- Footer rebuilt: accordion sections on mobile, newsletter strip, trust badges, working links to Shop/Blog/Account/Track Order, styled payment/app-store badges.

## Still stubs
- Login/signup screens aren't built — `/account` currently assumes a logged-in demo user (`constants/account.ts`).
- Payments, shipping, and inventory are mocked client-side only.