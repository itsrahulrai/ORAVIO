"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/footer/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCard } from "@/components/products/ProductCard";
import { FilterSidebar, type ShopFilters } from "@/components/products/FilterSidebar";
import { products, categories } from "@/constants/data";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;
const SORT_OPTIONS = ["Featured", "Price: Low to High", "Price: High to Low", "Top Rated"];

const defaultFilters: ShopFilters = {
  categories: [],
  brands: [],
  maxPrice: 800,
  minRating: 0,
};

function ShopPageInner() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category");
  const query = searchParams.get("q")?.toLowerCase() ?? "";

  const [filters, setFilters] = useState<ShopFilters>({
    ...defaultFilters,
    categories: urlCategory ? [urlCategory] : [],
  });
  const [sort, setSort] = useState(SORT_OPTIONS[0]);
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (
        query &&
        !p.title.toLowerCase().includes(query) &&
        !p.category.toLowerCase().includes(query) &&
        !p.brand.toLowerCase().includes(query)
      )
        return false;
      if (filters.categories.length && !filters.categories.includes(p.categorySlug)) return false;
      if (filters.brands.length && !filters.brands.includes(p.brand)) return false;
      if (p.price > filters.maxPrice) return false;
      if (filters.minRating && p.rating < filters.minRating) return false;
      return true;
    });

    if (sort === "Price: Low to High") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "Top Rated") list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [filters, sort, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleFilterChange = (next: ShopFilters) => {
    setFilters(next);
    setPage(1);
  };

  return (
    <>
      <Header />
      <main className="flex-1 mx-auto max-w-[1440px] w-full px-4 lg:px-8 py-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />

        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)]">
            {query ? `Results for "${query}"` : "All Products"}
            <span className="ml-2 text-sm font-medium text-[var(--color-subtext)]">
              ({filtered.length} items)
            </span>
          </h1>
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-1.5 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-semibold"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
        </div>

        <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar lg:hidden">
          {categories.map((cat) => {
            const active = filters.categories.includes(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() =>
                  handleFilterChange({
                    ...filters,
                    categories: active
                      ? filters.categories.filter((c) => c !== cat.id)
                      : [...filters.categories, cat.id],
                  })
                }
                className={cn(
                  "whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-transparent bg-brand-gradient text-white"
                    : "border-[var(--color-border)] text-[var(--color-text)]"
                )}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="flex gap-6">
          <div className="hidden lg:block">
            <FilterSidebar filters={filters} onChange={handleFilterChange} onReset={() => handleFilterChange(defaultFilters)} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-end mb-4">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-full border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-medium outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>

            {paginated.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--color-border)] py-20 text-center">
                <p className="text-lg font-bold text-[var(--color-text)]">No products found</p>
                <p className="text-sm text-[var(--color-subtext)] mt-1">
                  Try adjusting your filters or search terms.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {paginated.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`h-9 w-9 rounded-full text-sm font-semibold ${
                      page === i + 1
                        ? "bg-brand-gradient text-white"
                        : "border border-[var(--color-border)] text-[var(--color-text)]"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />

      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed left-0 top-0 z-50 h-full w-[85%] max-w-xs overflow-y-auto bg-[var(--color-bg)] p-4 lg:hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold">Filters</span>
                <button onClick={() => setMobileFiltersOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterSidebar filters={filters} onChange={handleFilterChange} onReset={() => handleFilterChange(defaultFilters)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default function ShopPageClient() {
  const searchParams = useSearchParams();
  return <ShopPageInner key={searchParams.toString()} />;
}
