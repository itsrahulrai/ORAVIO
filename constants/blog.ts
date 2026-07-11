import type { BlogPost } from "@/types/blog";

export const blogCategories = [
  "All",
  "Style Guides",
  "Tech",
  "Home",
  "Vendor Stories",
  "Company News",
];

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    slug: "capsule-wardrobe-2026",
    title: "How to Build a Capsule Wardrobe That Actually Works in 2026",
    excerpt:
      "Fewer pieces, more outfits — a practical framework for a wardrobe that mixes and matches without the closet clutter.",
    content: [
      "A capsule wardrobe isn't about owning less for the sake of it — it's about owning fewer things that all work together, so every purchase multiplies your outfit options instead of just sitting there.",
      "Start with a neutral base: two or three trousers, a handful of tops, and one structured outer layer, all in colors that share an undertone. Violet, charcoal, and warm neutrals pair surprisingly well and photograph better under most lighting.",
      "From there, add no more than three 'statement' pieces per season — a bold jacket, a patterned accessory, a standout shoe. These are what keep a small wardrobe from feeling repetitive.",
      "Finally, audit quarterly. If something hasn't left the closet in 90 days, it's probably not part of your capsule — sell it, donate it, or move it out of daily rotation.",
    ],
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
    category: "Style Guides",
    author: {
      name: "Amara Chen",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
      role: "Style Editor",
    },
    date: "2026-06-18",
    readTime: "6 min read",
    tags: ["fashion", "wardrobe", "minimalism"],
  },
  {
    id: "b2",
    slug: "smart-home-starter-kit",
    title: "The Smart Home Starter Kit: What's Actually Worth Buying",
    excerpt:
      "Smart bulbs, plugs, and speakers all sound great in theory. Here's what delivers real day-to-day value versus what collects dust.",
    content: [
      "Smart home shopping tends to start with excitement and end with three unused gadgets in a drawer. The trick is starting with routines, not devices.",
      "The single highest-value starting point is smart lighting on a schedule — it's the one automation that pays off every single day without you thinking about it.",
      "Smart plugs come second: cheap, flexible, and they turn 'dumb' appliances like fans, lamps, and coffee makers into scheduled or voice-controlled devices instantly.",
      "Skip the whole-home audio system until you've lived with a single speaker for a month. Most people overbuy on smart audio and underuse the third and fourth zones.",
    ],
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1200&auto=format&fit=crop",
    category: "Tech",
    author: {
      name: "Devon Ruiz",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
      role: "Tech Editor",
    },
    date: "2026-06-10",
    readTime: "5 min read",
    tags: ["smart home", "electronics", "gadgets"],
  },
  {
    id: "b3",
    slug: "small-space-living-room",
    title: "Designing a Living Room That Feels Big — Even When It Isn't",
    excerpt:
      "Furniture placement, light, and a few honest tricks for making a compact living room feel twice its size.",
    content: [
      "Small living rooms suffer most from furniture that's scaled for a showroom, not the actual room. Measure twice, and lean toward pieces with visible legs — they read as lighter, even at the same footprint.",
      "Light matters more than square footage. Layer three sources — ambient, task, and accent — instead of one overhead fixture doing all the work.",
      "Mirrors placed opposite a window do more for perceived space than almost any other single change you can make in an afternoon.",
      "And resist the urge to push every piece against the wall — floating a sofa a few inches off the wall, with a slim console behind it, often makes a room feel more intentional and larger at once.",
    ],
    image:
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1200&auto=format&fit=crop",
    category: "Home",
    author: {
      name: "Priya Sharma",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=200&auto=format&fit=crop",
      role: "Home Editor",
    },
    date: "2026-05-29",
    readTime: "7 min read",
    tags: ["home", "interior design", "small space"],
  },
  {
    id: "b4",
    slug: "vendor-spotlight-nordic-nest",
    title: "Vendor Spotlight: How Nordic Nest Went From Garage to Marketplace Bestseller",
    excerpt:
      "A conversation with the team behind one of Novara's fastest-growing home goods vendors.",
    content: [
      "Nordic Nest started three years ago as a single founder importing minimalist lighting from a small workshop — today it ships thousands of orders a month through the marketplace.",
      "\"We didn't have a marketing budget in year one,\" the founder told us. \"What we had was fast shipping and honest product photos. That's still 80% of the job.\"",
      "The team credits Novara's vendor analytics dashboard for helping them spot which lamp finishes were underperforming months before a seasonal slowdown would have hidden the trend.",
      "Their advice to new vendors: start narrow. Nordic Nest launched with six products, not sixty, and used the margin from a focused catalog to fund better packaging.",
    ],
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200&auto=format&fit=crop",
    category: "Vendor Stories",
    author: {
      name: "Marcus Lee",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
      role: "Community Editor",
    },
    date: "2026-05-14",
    readTime: "4 min read",
    tags: ["vendors", "marketplace", "small business"],
  },
  {
    id: "b5",
    slug: "novara-30-day-returns",
    title: "We're Extending Every Order to 30-Day Free Returns",
    excerpt:
      "Starting this month, every vendor on Novara offers a standardized 30-day return window — no exceptions, no fine print.",
    content: [
      "Return policies across a multi-vendor marketplace used to vary wildly by seller, which made shopping confusing. Starting this month, that changes.",
      "Every order placed on Novara — regardless of vendor — now qualifies for a 30-day free return window, with return shipping labels generated automatically from your order history.",
      "This policy is retroactive for any order placed in the last 15 days, and applies automatically going forward. No action is needed on your part.",
      "We think a marketplace should feel as safe to buy from as a single trusted store, and a consistent return policy is one of the clearest ways to get there.",
    ],
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1200&auto=format&fit=crop",
    category: "Company News",
    author: {
      name: "Novara Team",
      avatar: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=200&auto=format&fit=crop",
      role: "Official Announcement",
    },
    date: "2026-05-02",
    readTime: "3 min read",
    tags: ["company news", "returns", "policy"],
  },
  {
    id: "b6",
    slug: "sneaker-care-guide",
    title: "The 10-Minute Sneaker Care Routine That Doubles Their Lifespan",
    excerpt:
      "A quick, realistic maintenance routine — no special tools beyond what you probably already own.",
    content: [
      "Most sneaker damage isn't from wear — it's from neglect between wears. Ten minutes a week is enough to meaningfully extend the life of almost any pair.",
      "Start dry: a soft brush to knock loose dirt before it works into the material is the single highest-leverage step, and the one most people skip.",
      "Rotate at least two pairs in regular rotation. Foam midsoles need roughly 24 hours to fully decompress after a wear — back-to-back days in the same pair compresses that foam permanently over time.",
      "Store with shoe trees or stuffed paper, out of direct sunlight. UV exposure is the fastest way to yellow a white midsole, often within a single season.",
    ],
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
    category: "Style Guides",
    author: {
      name: "Amara Chen",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
      role: "Style Editor",
    },
    date: "2026-04-20",
    readTime: "4 min read",
    tags: ["fashion", "sneakers", "care guide"],
  },
];

export const getBlogPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);
export const getRelatedPosts = (post: BlogPost, limit = 3) =>
  blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, limit);
