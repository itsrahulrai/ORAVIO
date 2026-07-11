import Image from "next/image";
import Link from "next/link";
import { Star, Pencil } from "lucide-react";
import { Rating } from "@/components/ui/Rating";
import { products } from "@/constants/data";

// Pull a small set of "your reviews" from products' review lists for a realistic demo.
const myReviews = products.slice(0, 3).map((p, i) => ({
  product: p,
  rating: p.reviewsList?.[i % (p.reviewsList?.length || 1)]?.rating ?? 5,
  comment: p.reviewsList?.[i % (p.reviewsList?.length || 1)]?.comment ?? "Great product!",
  date: p.reviewsList?.[i % (p.reviewsList?.length || 1)]?.date ?? "2026-06-01",
}));

export default function ReviewsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold text-[var(--color-text)]">Reviews & Ratings</h1>
      <p className="text-sm text-[var(--color-subtext)]">
        Products you&apos;ve reviewed. Your feedback helps other shoppers and vendors alike.
      </p>

      <div className="space-y-3">
        {myReviews.map(({ product, rating, comment, date }) => (
          <div key={product.id} className="flex gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-4">
            <Link href={`/product/${product.slug}`} className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[var(--color-bg)]">
              <Image src={product.image} alt={product.title} fill sizes="64px" className="object-cover" />
            </Link>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <Link href={`/product/${product.slug}`} className="text-sm font-bold text-[var(--color-text)] hover:text-[var(--color-primary)]">
                  {product.title}
                </Link>
                <span className="text-xs text-[var(--color-subtext)]">
                  {new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
              </div>
              <Rating value={rating} />
              <p className="mt-1 text-sm text-[var(--color-subtext)]">{comment}</p>
              <button className="mt-2 flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)]">
                <Pencil className="h-3 w-3" /> Edit Review
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-dashed border-[var(--color-border)] p-5 text-center">
        <Star className="h-8 w-8 mx-auto text-[var(--color-gold)] mb-2" fill="var(--color-gold)" />
        <p className="text-sm font-semibold text-[var(--color-text)]">Bought something recently?</p>
        <p className="text-xs text-[var(--color-subtext)] mb-3">
          Share a review from your order history to help other shoppers.
        </p>
        <Link href="/account/orders" className="text-xs font-bold text-[var(--color-primary)] hover:underline">
          Go to Orders →
        </Link>
      </div>
    </div>
  );
}
