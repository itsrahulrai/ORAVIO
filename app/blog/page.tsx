"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/footer/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogCard } from "@/components/blog/BlogCard";
import { blogPosts, blogCategories } from "@/constants/blog";
import { cn } from "@/lib/utils";

export default function BlogPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return blogPosts.filter((post) => {
      if (category !== "All" && post.category !== category) return false;
      if (query && !post.title.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [category, query]);

  const [featured, ...rest] = filtered;

  return (
    <>
      <Header />
      <main className="flex-1 mx-auto max-w-[1200px] w-full px-4 lg:px-8 py-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

        <div className="mb-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wide text-[var(--color-primary)]">
            The Novara Journal
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--color-text)]">
            Style, Tech, and Home Stories
          </h1>
          <p className="mt-2 text-sm text-[var(--color-subtext)] max-w-lg mx-auto">
            Guides, vendor spotlights, and news from the Novara marketplace team.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-8">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                  category === cat
                    ? "border-transparent bg-brand-gradient text-white"
                    : "border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]/40"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-subtext)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full sm:w-64 rounded-full border border-[var(--color-border)] bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--color-border)] py-20 text-center">
            <p className="text-lg font-bold text-[var(--color-text)]">No articles found</p>
            <p className="text-sm text-[var(--color-subtext)] mt-1">Try a different category or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {featured && <BlogCard post={featured} featured />}
            {rest.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
