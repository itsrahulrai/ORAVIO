import type { Brand, Category, Product, Banner, HeroSlide, Coupon } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/images/banners/b1.png",
  },
  {
    id: "2",
    image: "/images/banners/b2.png",
  },
  {
    id: "3",
    image: "/images/banners/b3.png",
  },
  {
    id: "4",
    image: "/images/banners/b4.png",
  },
  {
    id: "5",
    image: "/images/banners/b5.png",
  }
]

export const categories: Category[] = [
  { id: "fashion", name: "Fashion", icon: "Shirt", items: 1200 },
  { id: "electronics", name: "Electronics", icon: "Headphones", items: 950 },
  { id: "home", name: "Home & Living", icon: "Sofa", items: 800 },
  { id: "beauty", name: "Beauty", icon: "Sparkles", items: 650 },
  { id: "sports", name: "Sports", icon: "Dumbbell", items: 750 },
  { id: "accessories", name: "Accessories", icon: "ShoppingBag", items: 500 },
  { id: "kids", name: "Toys & Kids", icon: "Baby", items: 600 },
  { id: "auto", name: "Automotive", icon: "CarFront", items: 300 },
  { id: "jewelry", name: "Jewelry", icon: "Gem", items: 280 },
];

export const banners: Banner[] = [
  {
    id: "fashion",
    image: "/images/promo-banners/b1.png",
  },
  {
    id: "electronics",
    image: "/images/promo-banners/b2.png",
  },
  {
    id: "watch",
    image: "/images/promo-banners/b3.png",
  },
];

const sampleReviews = (title: string): Product["reviewsList"] => [
  {
    id: "r1",
    author: "Amara K.",
    rating: 5,
    date: "2026-06-02",
    comment: `${title} exceeded my expectations — build quality feels premium and delivery was fast.`,
  },
  {
    id: "r2",
    author: "Devon R.",
    rating: 4,
    date: "2026-05-18",
    comment: "Good value for the price. Packaging was excellent, would buy again.",
  },
  {
    id: "r3",
    author: "Priya S.",
    rating: 5,
    date: "2026-04-27",
    comment: "Exactly as described. The vendor was responsive about my questions before ordering.",
  },
];

// Single source of truth for every product on the site.
export const products: Product[] = [
  {
    id: "fd-1",
    slug: "smart-watch-series-8",
    title: "Smart Watch Series 8",
    category: "Electronics",
    categorySlug: "electronics",
    brand: "Apple",
    vendor: "TechHub Official Store",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544117519-31a4b719223d?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop",
    price: 199,
    oldPrice: 249,
    discount: 20,
    rating: 4.8,
    reviews: 210,
    reviewsList: sampleReviews("The Smart Watch Series 8"),
    description:
      "Track your fitness, heart rate, and sleep with precision. The Smart Watch Series 8 pairs a vivid always-on display with 18-hour battery life, water resistance, and seamless phone notifications — built for everyday performance.",
    specs: [
      { label: "Display", value: "1.9\" AMOLED, Always-On" },
      { label: "Battery Life", value: "Up to 18 hours" },
      { label: "Water Resistance", value: "5 ATM" },
      { label: "Connectivity", value: "Bluetooth 5.3, GPS" },
    ],
    colors: ["#171717", "#C9A15F", "#5B21B6"],
    sizes: ["40mm", "44mm"],
    stock: 24,
  },
  {
    id: "fd-2",
    slug: "mens-casual-sneakers",
    title: "Men's Casual Sneakers",
    category: "Fashion",
    categorySlug: "fashion",
    brand: "Nike",
    vendor: "Urban Sole Co.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600185365483-26d7a4fdd1e3?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
    price: 59,
    oldPrice: 89,
    discount: 15,
    rating: 4.7,
    reviews: 98,
    reviewsList: sampleReviews("These sneakers"),
    description:
      "Lightweight knit uppers, cushioned midsoles, and a versatile silhouette that goes from errands to evenings out. Breathable, durable, and comfortable enough for all-day wear.",
    specs: [
      { label: "Upper", value: "Breathable knit mesh" },
      { label: "Sole", value: "Rubber, non-slip" },
      { label: "Fit", value: "True to size" },
    ],
    colors: ["#171717", "#FFFFFF", "#5B21B6"],
    sizes: ["7", "8", "9", "10", "11"],
    stock: 40,
  },
  {
    id: "fd-3",
    slug: "luxury-handbag",
    title: "Luxury Handbag",
    category: "Accessories",
    categorySlug: "accessories",
    brand: "Zara",
    vendor: "Maison Belle",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop",
    price: 129,
    oldPrice: 189,
    discount: 30,
    rating: 4.9,
    reviews: 64,
    reviewsList: sampleReviews("This handbag"),
    description:
      "Full-grain vegan leather, gold-tone hardware, and a structured silhouette that pairs equally well with tailored or casual looks. Includes a detachable strap and dust bag.",
    specs: [
      { label: "Material", value: "Vegan leather" },
      { label: "Dimensions", value: "30 x 22 x 12 cm" },
      { label: "Closure", value: "Magnetic snap" },
    ],
    colors: ["#171717", "#8B5E34", "#C9A15F"],
    stock: 12,
  },
  {
    id: "fd-4",
    slug: "skincare-gift-set",
    title: "Skincare Gift Set",
    category: "Beauty",
    categorySlug: "beauty",
    brand: "Philips",
    vendor: "Glow Ritual",
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop",
    price: 49,
    oldPrice: 69,
    discount: 0,
    rating: 4.8,
    reviews: 84,
    reviewsList: sampleReviews("This gift set"),
    badge: "new",
    description:
      "A curated 5-piece ritual — cleanser, toner, serum, moisturizer and SPF — formulated with niacinamide and hyaluronic acid for a balanced, radiant complexion.",
    specs: [
      { label: "Set Includes", value: "5 full-size products" },
      { label: "Skin Type", value: "All skin types" },
      { label: "Cruelty Free", value: "Yes" },
    ],
    stock: 33,
  },
  {
    id: "fd-5",
    slug: "modern-desk-lamp",
    title: "Modern Desk Lamp",
    category: "Home & Living",
    categorySlug: "home",
    brand: "Bosch",
    vendor: "Nordic Nest",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop",
    price: 89,
    oldPrice: 99,
    discount: 10,
    rating: 4.7,
    reviews: 30,
    reviewsList: sampleReviews("This lamp"),
    description:
      "Adjustable arm, three color temperatures, and touch dimming in a minimalist aluminum body — designed to look as good off as it does on.",
    specs: [
      { label: "Light Source", value: "LED, 3 color modes" },
      { label: "Power", value: "USB-C, 10W" },
      { label: "Material", value: "Brushed aluminum" },
    ],
    colors: ["#171717", "#FFFFFF"],
    stock: 18,
  },
  {
    id: "bs-1",
    slug: "smartphone-x-pro",
    title: "Smartphone X Pro",
    category: "Electronics",
    categorySlug: "electronics",
    brand: "Samsung",
    vendor: "TechHub Official Store",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592286927505-1def25115558?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601972599720-36938d4ecd31?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop",
    price: 699,
    oldPrice: 899,
    discount: 25,
    rating: 4.8,
    reviews: 88,
    reviewsList: sampleReviews("This phone"),
    description:
      "A 6.7\" AMOLED display, triple-camera system, and all-day battery life bring flagship performance to a mid-premium price point.",
    specs: [
      { label: "Display", value: "6.7\" AMOLED, 120Hz" },
      { label: "Storage", value: "256GB" },
      { label: "Camera", value: "Triple 50MP system" },
      { label: "Battery", value: "5000mAh" },
    ],
    colors: ["#171717", "#5B21B6", "#C9A15F"],
    stock: 15,
  },
  {
    id: "bs-2",
    slug: "air-purifier-pro",
    title: "Air Purifier Pro",
    category: "Home & Living",
    categorySlug: "home",
    brand: "Philips",
    vendor: "Nordic Nest",
    images: [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?q=80&w=600&auto=format&fit=crop",
    price: 149,
    oldPrice: 199,
    discount: 30,
    rating: 4.7,
    reviews: 66,
    reviewsList: sampleReviews("This purifier"),
    description:
      "HEPA H13 filtration clears allergens, smoke, and odors from rooms up to 400 sq ft, with quiet sleep mode and real-time air quality display.",
    specs: [
      { label: "Filter", value: "HEPA H13" },
      { label: "Coverage", value: "400 sq ft" },
      { label: "Noise Level", value: "24dB (sleep mode)" },
    ],
    stock: 20,
  },
  {
    id: "bs-3",
    slug: "makeup-kit",
    title: "Makeup Kit",
    category: "Beauty",
    categorySlug: "beauty",
    brand: "Zara",
    vendor: "Glow Ritual",
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
    price: 59,
    oldPrice: 79,
    discount: 15,
    rating: 4.8,
    reviews: 56,
    reviewsList: sampleReviews("This kit"),
    description:
      "A 12-piece professional kit with foundation, palette, brushes, and setting spray — everything needed for a full face, day or night.",
    specs: [
      { label: "Pieces", value: "12" },
      { label: "Finish", value: "Matte & dewy options" },
    ],
    stock: 28,
  },
  {
    id: "bs-4",
    slug: "polarized-sunglasses",
    title: "Polarized Sunglasses",
    category: "Accessories",
    categorySlug: "accessories",
    brand: "Zara",
    vendor: "Urban Sole Co.",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600&auto=format&fit=crop",
    price: 66,
    oldPrice: 89,
    discount: 0,
    rating: 4.7,
    reviews: 60,
    reviewsList: sampleReviews("These sunglasses"),
    badge: "new",
    description:
      "UV400 polarized lenses cut glare without distorting color, set in a lightweight acetate frame that holds its shape all season.",
    specs: [
      { label: "Lens", value: "Polarized, UV400" },
      { label: "Frame", value: "Acetate" },
    ],
    colors: ["#171717", "#8B5E34"],
    stock: 45,
  },
  {
    id: "bs-5",
    slug: "yoga-mat",
    title: "Yoga Mat",
    category: "Sports",
    categorySlug: "sports",
    brand: "Puma",
    vendor: "Active Life Co.",
    images: [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?q=80&w=600&auto=format&fit=crop",
    price: 39,
    oldPrice: 66,
    discount: 30,
    rating: 4.8,
    reviews: 60,
    reviewsList: sampleReviews("This mat"),
    description:
      "Non-slip, double-sided grip with 6mm cushioning for joint support — rolls up tight with an included carry strap.",
    specs: [
      { label: "Thickness", value: "6mm" },
      { label: "Material", value: "TPE, non-toxic" },
    ],
    colors: ["#5B21B6", "#171717"],
    stock: 50,
  },
  {
    id: "bs-6",
    slug: "bluetooth-speaker",
    title: "Bluetooth Speaker",
    category: "Electronics",
    categorySlug: "electronics",
    brand: "Bosch",
    vendor: "TechHub Official Store",
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=600&auto=format&fit=crop",
    price: 89,
    oldPrice: 119,
    discount: 25,
    rating: 4.7,
    reviews: 60,
    reviewsList: sampleReviews("This speaker"),
    description:
      "360° sound, IPX7 waterproofing, and 20-hour battery life make this the speaker that goes from the shower to the campsite.",
    specs: [
      { label: "Battery Life", value: "20 hours" },
      { label: "Waterproofing", value: "IPX7" },
      { label: "Connectivity", value: "Bluetooth 5.2" },
    ],
    colors: ["#171717", "#5B21B6"],
    stock: 22,
  },
  {
    id: "mp-1",
    slug: "gaming-chair",
    title: "Gaming Chair",
    category: "Home & Living",
    categorySlug: "home",
    brand: "Bosch",
    vendor: "Nordic Nest",
    images: [
      "https://images.unsplash.com/photo-1598550476439-6847785fcea6?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1598550473359-433d5cf2c9c7?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1598550476439-6847785fcea6?q=80&w=600&auto=format&fit=crop",
    price: 199,
    oldPrice: 249,
    discount: 20,
    rating: 4.6,
    reviews: 40,
    reviewsList: sampleReviews("This chair"),
    description:
      "Ergonomic lumbar support, 4D armrests, and a 155° recline built for long sessions — at your desk or in the game.",
    specs: [
      { label: "Recline", value: "Up to 155°" },
      { label: "Weight Capacity", value: "300 lbs" },
    ],
    colors: ["#171717", "#5B21B6"],
    stock: 10,
  },
  {
    id: "mp-2",
    slug: "smart-led-bulb",
    title: "Smart LED Bulb",
    category: "Electronics",
    categorySlug: "electronics",
    brand: "Philips",
    vendor: "TechHub Official Store",
    images: [
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=900&q=80",
    ],
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=600&q=80",
    price: 19,
    oldPrice: 29,
    discount: 15,
    rating: 4.5,
    reviews: 18,
    reviewsList: sampleReviews("This bulb"),
    badge: "new",
    description:
      "16 million colors, voice assistant compatible, and app-based scheduling — mood lighting that fits any room in seconds.",
    specs: [
      { label: "Brightness", value: "800 lumens" },
      { label: "Compatibility", value: "Alexa, Google Home" },
    ],
    stock: 60,
  },
  {
    id: "mp-3",
    slug: "coffee-maker",
    title: "Coffee Maker",
    category: "Home & Living",
    categorySlug: "home",
    brand: "Bosch",
    vendor: "Nordic Nest",
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600&auto=format&fit=crop",
    price: 49,
    oldPrice: 69,
    discount: 0,
    rating: 4.7,
    reviews: 33,
    reviewsList: sampleReviews("This coffee maker"),
    description:
      "Brews a full 12-cup carafe in under 8 minutes with a reusable filter and auto shut-off for safety.",
    specs: [
      { label: "Capacity", value: "12 cups" },
      { label: "Filter", value: "Reusable, no paper needed" },
    ],
    stock: 25,
  },
 {
  id: "mp-4",
  slug: "wireless-earbuds",
  title: "Wireless Earbuds",
  category: "Electronics",
  categorySlug: "electronics",
  brand: "Samsung",
  vendor: "TechHub Official Store",
  images: [
    "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=80",
  ],
  image:
    "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=600&q=80",
  price: 79,
  oldPrice: 99,
  discount: 20,
  rating: 4.8,
  reviews: 152,
  reviewsList: sampleReviews("These earbuds"),
  description:
    "Premium wireless earbuds with active noise cancellation, crystal-clear calls, and up to 30 hours of battery life.",
  specs: [
    { label: "Battery", value: "30 Hours" },
    { label: "Connectivity", value: "Bluetooth 5.3" },
  ],
  stock: 40,
},
  {
    id: "mp-5",
    slug: "dslr-camera",
    title: "DSLR Camera",
    category: "Electronics",
    categorySlug: "electronics",
    brand: "Samsung",
    vendor: "TechHub Official Store",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=900&auto=format&fit=crop",
    ],
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600&auto=format&fit=crop",
    price: 499,
    oldPrice: 699,
    discount: 30,
    rating: 4.9,
    reviews: 51,
    reviewsList: sampleReviews("This camera"),
    description:
      "24.2MP APS-C sensor, 4K video, and a vari-angle touchscreen — built for creators moving from phone to real glass.",
    specs: [
      { label: "Sensor", value: "24.2MP APS-C" },
      { label: "Video", value: "4K30fps" },
    ],
    stock: 8,
  },
 {
  id: "mp-6",
  slug: "electric-kettle",
  title: "Electric Kettle",
  category: "Home & Living",
  categorySlug: "home",
  brand: "Bosch",
  vendor: "Nordic Nest",
  images: [
    "https://images.pexels.com/photos/5824519/pexels-photo-5824519.jpeg?auto=compress&cs=tinysrgb&w=900",
  ],
  image:
    "https://images.pexels.com/photos/5824519/pexels-photo-5824519.jpeg?auto=compress&cs=tinysrgb&w=600",
  price: 24,
  oldPrice: 29,
  discount: 10,
  rating: 4.4,
  reviews: 12,
  reviewsList: sampleReviews("This kettle"),
  description:
    "1.7L capacity, boils in 3 minutes flat, with auto shut-off and a concealed heating element for easy cleaning.",
  specs: [
    { label: "Capacity", value: "1.7L" },
    { label: "Power", value: "1850W" },
  ],
  stock: 35,
}
];

export const flashDeals: Product[] = products.filter((p) => p.id.startsWith("fd-"));
export const bestSelling: Product[] = products.filter((p) => p.id.startsWith("bs-"));
export const moreProducts: Product[] = products.filter((p) => p.id.startsWith("mp-"));

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const getRelatedProducts = (product: Product, limit = 5) => {
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  // Never leave "You may also like" empty — top up with other in-stock products.
  const fallback = products.filter(
    (p) => p.id !== product.id && !sameCategory.includes(p)
  );
  return [...sameCategory, ...fallback].slice(0, limit);
};

export const topCategories = [
  {
    id: "fashion",
    name: "Women's Fashion",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "fashion",
    name: "Men's Fashion",
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "electronics",
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "home",
    name: "Home & Living",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "beauty",
    name: "Beauty & Health",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "sports",
    name: "Sports & Outdoors",
    image:
      "https://images.unsplash.com/photo-1517637382994-f02da38c6728?q=80&w=600&auto=format&fit=crop",
  },
];

export const brands: Brand[] = [
  { id: "nike", name: "Nike", logo: "Nike" },
  { id: "adidas", name: "Adidas", logo: "Adidas" },
  { id: "samsung", name: "Samsung", logo: "Samsung" },
  { id: "puma", name: "Puma", logo: "Puma" },
  { id: "zara", name: "Zara", logo: "Zara" },
  { id: "philips", name: "Philips", logo: "Philips" },
  { id: "bosch", name: "Bosch", logo: "Bosch" },
  { id: "apple", name: "Apple", logo: "Apple" },
];
export const navLinks = [
  { id: "home", label: "Home", href: "/" },
  { id: "shop", label: "Shop", href: "/shop" },
  { id: "deals", label: "Deals", href: "/shop?sort=deals", badge: "Hot" },
  { id: "new", label: "New Arrivals", href: "/shop?sort=new" },
  { id: "top", label: "Top Selling", href: "/shop?sort=top" },
  { id: "brands", label: "Brands", href: "/brands" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export const coupons: Coupon[] = [
  { code: "NOVARA10", type: "percent", value: 10, minOrder: 0, description: "10% off your order" },
  { code: "SAVE20", type: "percent", value: 20, minOrder: 100, description: "20% off orders over $100" },
  { code: "FLAT15", type: "flat", value: 15, minOrder: 50, description: "$15 off orders over $50" },
  { code: "WELCOME25", type: "percent", value: 25, minOrder: 150, description: "25% off orders over $150 — new customers" },
];
