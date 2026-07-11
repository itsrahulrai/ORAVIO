"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const cards = [
  {
    title: "Mega Sale\nUp to 70% Off",
    subtitle: "On Fashion, Electronics & More",
    tone: "purple",
  },
  {
    title: "Fashion Collection",
    subtitle: "Latest Trends",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=500&auto=format&fit=crop",
  },
  {
    title: "Home Essentials",
    subtitle: "Best For Your Home",
    image:
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=500&auto=format&fit=crop",
  },
  {
    title: "Beauty Store",
    subtitle: "Glow Up Daily",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=500&auto=format&fit=crop",
  },
];

export function CategoryPromotionGrid() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 relative overflow-hidden rounded-2xl bg-brand-gradient p-6 sm:p-8 flex flex-col justify-center text-white min-h-[220px]"
        >
          <span className="inline-block w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-bold mb-3">
            Limited Time Offer
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight whitespace-pre-line">
            {cards[0].title}
          </h3>
          <p className="text-white/80 text-sm mt-1">{cards[0].subtitle}</p>
          <Button variant="secondary" className="mt-5 w-fit">
            Shop Now
          </Button>
          <motion.div
            animate={{ rotate: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -right-6 -bottom-6 h-32 w-32 rounded-3xl bg-white/10"
          />
        </motion.div>

        {cards.slice(1).map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group relative overflow-hidden rounded-2xl min-h-[220px]"
          >
            <Image
              src={card.image!}
              alt={card.title}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 p-5 text-white">
              <p className="text-xs font-semibold text-white/80">{card.subtitle}</p>
              <h4 className="text-lg font-bold">{card.title}</h4>
              <Link href="/shop" className="text-xs font-bold underline underline-offset-2">
                Shop Now →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
