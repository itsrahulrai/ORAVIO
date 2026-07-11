"use client";

import { categories, brands } from "@/constants/data";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

export interface ShopFilters {
  categories: string[];
  brands: string[];
  maxPrice: number;
  minRating: number;
}

const PRICE_CAP = 800;

export function FilterSidebar({
  filters,
  onChange,
  onReset,
}: {
  filters: ShopFilters;
  onChange: (next: ShopFilters) => void;
  onReset: () => void;
}) {
  const toggleCategory = (id: string) => {
    onChange({
      ...filters,
      categories: filters.categories.includes(id)
        ? filters.categories.filter((c) => c !== id)
        : [...filters.categories, id],
    });
  };

  const toggleBrand = (name: string) => {
    onChange({
      ...filters,
      brands: filters.brands.includes(name)
        ? filters.brands.filter((b) => b !== name)
        : [...filters.brands, name],
    });
  };

  return (
    <aside className="w-full lg:w-64 shrink-0 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-[var(--color-text)]">Filters</h3>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
        >
          Reset all
        </button>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-4">
        <h4 className="text-xs font-bold uppercase tracking-wide text-[var(--color-subtext)] mb-3">
          Category
        </h4>
        <div className="flex flex-col gap-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat.id)}
                onChange={() => toggleCategory(cat.id)}
                className="h-4 w-4 rounded accent-[var(--color-primary)]"
              />
              <span className="text-[var(--color-text)]">{cat.name}</span>
              <span className="ml-auto text-xs text-[var(--color-subtext)]">{cat.items}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-4">
        <h4 className="text-xs font-bold uppercase tracking-wide text-[var(--color-subtext)] mb-3">
          Price Range
        </h4>
        <input
          type="range"
          min={0}
          max={PRICE_CAP}
          step={10}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-[var(--color-primary)]"
        />
        <div className="flex justify-between text-xs text-[var(--color-subtext)] mt-1">
          <span>$0</span>
          <span className="font-semibold text-[var(--color-text)]">
            Up to ${filters.maxPrice}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-4">
        <h4 className="text-xs font-bold uppercase tracking-wide text-[var(--color-subtext)] mb-3">
          Brand
        </h4>
        <div className="flex flex-col gap-2">
          {brands.map((brand) => (
            <label key={brand.id} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand.name)}
                onChange={() => toggleBrand(brand.name)}
                className="h-4 w-4 rounded accent-[var(--color-primary)]"
              />
              <span className="text-[var(--color-text)]">{brand.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-4">
        <h4 className="text-xs font-bold uppercase tracking-wide text-[var(--color-subtext)] mb-3">
          Rating
        </h4>
        <div className="flex flex-col gap-2">
          {[4, 3, 2, 1].map((rating) => (
            <button
              key={rating}
              onClick={() => onChange({ ...filters, minRating: filters.minRating === rating ? 0 : rating })}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm transition-colors",
                filters.minRating === rating
                  ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-semibold"
                  : "text-[var(--color-subtext)] hover:bg-[var(--color-bg)]"
              )}
            >
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5"
                    fill={i < rating ? "var(--color-gold)" : "#E5E1EE"}
                    stroke="none"
                  />
                ))}
              </span>
              & up
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
