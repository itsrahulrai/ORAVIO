import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/footer/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductBuyBox } from "@/components/product/ProductBuyBox";
import { ProductTabs } from "@/components/product/ProductTabs";
import { FrequentlyBoughtTogether } from "@/components/product/FrequentlyBoughtTogether";
import { StickyAddToCartBar } from "@/components/product/StickyAddToCartBar";
import { RecentlyViewedTracker } from "@/components/product/RecentlyViewedTracker";
import { RecentlyViewedSection } from "@/components/product/RecentlyViewedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import { getProductBySlug, getRelatedProducts, products } from "@/constants/data";
import { Truck, ShieldCheck, RotateCcw, PackageCheck } from "lucide-react";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RecentlyViewedTracker productId={product.id} />
      <Header />
      <main className="flex-1 mx-auto max-w-[1440px] w-full px-4 lg:px-8 py-6 pb-24 lg:pb-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: product.category, href: `/shop?category=${product.categorySlug}` },
            { label: product.title },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <ProductGallery images={product.images} title={product.title} />
          <div>
            <ProductBuyBox product={product} />
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[var(--color-subtext)]">
              <span>
                SKU: <span className="font-semibold text-[var(--color-text)]">NV-{product.id.toUpperCase()}</span>
              </span>
              <span>
                Brand: <span className="font-semibold text-[var(--color-text)]">{product.brand}</span>
              </span>
              <span className="flex items-center gap-1 font-semibold text-[var(--color-success)]">
                <PackageCheck className="h-3.5 w-3.5" />
                {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-4 max-w-2xl">
          <span className="flex items-center gap-2 text-xs font-semibold text-[var(--color-text)]">
            <Truck className="h-4 w-4 text-[var(--color-primary)]" /> Free Delivery
          </span>
          <span className="flex items-center gap-2 text-xs font-semibold text-[var(--color-text)]">
            <RotateCcw className="h-4 w-4 text-[var(--color-primary)]" /> 30 Days Return
          </span>
          <span className="flex items-center gap-2 text-xs font-semibold text-[var(--color-text)]">
            <ShieldCheck className="h-4 w-4 text-[var(--color-primary)]" /> Secure Payment
          </span>
        </div>

        <ProductTabs product={product} />

        <FrequentlyBoughtTogether product={product} companions={related.slice(0, 2)} />

        {related.length > 0 && (
          <section className="mt-8">
            <SectionHeading title="You May Also Like" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        <RecentlyViewedSection excludeId={product.id} />
      </main>
      <Footer />
      <StickyAddToCartBar product={product} />
    </>
  );
}
