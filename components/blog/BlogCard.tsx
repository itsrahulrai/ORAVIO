import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { BlogPost } from "@/types/blog";
import { Badge } from "@/components/ui/Badge";

export function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group block overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white transition-shadow hover:shadow-[0_18px_36px_-16px_rgba(76,29,149,0.28)] ${
        featured ? "sm:col-span-2" : ""
      }`}
    >
      <div className={`relative w-full overflow-hidden ${featured ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes={featured ? "(max-width: 768px) 100vw, 800px" : "(max-width: 768px) 100vw, 400px"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <Badge tone="primary">{post.category}</Badge>
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <h3
          className={`font-extrabold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors ${
            featured ? "text-xl sm:text-2xl" : "text-base"
          }`}
        >
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-[var(--color-subtext)] line-clamp-2">{post.excerpt}</p>
        <div className="mt-4 flex items-center gap-3">
          <div className="relative h-8 w-8 overflow-hidden rounded-full">
            <Image src={post.author.avatar} alt={post.author.name} fill sizes="32px" className="object-cover" />
          </div>
          <div className="text-xs">
            <p className="font-semibold text-[var(--color-text)]">{post.author.name}</p>
            <p className="flex items-center gap-1 text-[var(--color-subtext)]">
              <Clock className="h-3 w-3" /> {post.readTime}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
