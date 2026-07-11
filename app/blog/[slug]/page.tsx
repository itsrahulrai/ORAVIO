import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, Calendar, Link2 } from "lucide-react";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/footer/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { BlogCard } from "@/components/blog/BlogCard";
import { blogPosts, getBlogPostBySlug, getRelatedPosts } from "@/constants/blog";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.image] },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();
  const related = getRelatedPosts(post);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: { "@type": "Person", name: post.author.name },
    datePublished: post.date,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="flex-1 mx-auto max-w-3xl w-full px-4 lg:px-8 py-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />

        <Badge tone="primary">{post.category}</Badge>
        <h1 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight text-[var(--color-text)]">
          {post.title}
        </h1>

        <div className="mt-5 flex items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-full">
            <Image src={post.author.avatar} alt={post.author.name} fill sizes="44px" className="object-cover" />
          </div>
          <div className="text-sm">
            <p className="font-bold text-[var(--color-text)]">{post.author.name}</p>
            <p className="text-[var(--color-subtext)]">{post.author.role}</p>
          </div>
          <div className="ml-auto flex flex-col items-end gap-1 text-xs text-[var(--color-subtext)]">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {post.readTime}
            </span>
          </div>
        </div>

        <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl">
          <Image src={post.image} alt={post.title} fill sizes="700px" className="object-cover" priority />
        </div>

        <article className="mt-8 space-y-5 text-[15px] leading-relaxed text-[var(--color-subtext)]">
          {post.content.map((para, i) => (
            <p key={i} className={i === 0 ? "text-base text-[var(--color-text)] font-medium" : ""}>
              {para}
            </p>
          ))}
        </article>

        <div className="mt-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[var(--color-bg)] px-3 py-1 text-xs font-semibold text-[var(--color-subtext)]"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 border-y border-[var(--color-border)] py-4">
          <span className="text-sm font-bold text-[var(--color-text)]">Share this article</span>
          <div className="flex gap-2 ml-auto">
            {[FaFacebookF, FaTwitter, FaLinkedinIn, Link2].map((Icon, i) => (
              <button
                key={i}
                aria-label="Share"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-start gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
            <Image src={post.author.avatar} alt={post.author.name} fill sizes="64px" className="object-cover" />
          </div>
          <div>
            <p className="font-bold text-[var(--color-text)]">{post.author.name}</p>
            <p className="text-xs text-[var(--color-subtext)] mb-1">{post.author.role}</p>
            <p className="text-sm text-[var(--color-subtext)]">
              Writes about {post.category.toLowerCase()} for the Novara Journal, with a focus on practical,
              no-fluff advice readers can use the same day.
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-extrabold text-[var(--color-text)] mb-4">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-10 text-center">
          <Link href="/blog" className="text-sm font-semibold text-[var(--color-primary)] hover:underline">
            ← Back to all articles
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
